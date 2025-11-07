import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DateTime } from 'luxon';
import { Model } from 'mongoose';
import { EGYPT_TIMEZONE } from '../../common/constants/timezone';
import {
  AvailabilityRule,
  AvailabilityRuleDocument,
} from '../../DB/model/availability-rule.model';
import {
  Booking,
  BookingDocument,
  BookingStatus,
} from '../../DB/model/booking.model';
import { Space, SpaceDocument } from '../../DB/model/space.model';
import { TenantsService } from '../tenants/tenants.service';
import { CreateSpaceDto } from './dto/create-space.dto';
import { AvailabilityRuleInputDto } from './dto/upsert-availability.dto';

export interface SlotDto {
  start: string;
  end: string;
  isBooked: boolean;
}

@Injectable()
export class SpacesService {
  constructor(
    @InjectModel(Space.name) private readonly spaceModel: Model<SpaceDocument>,
    @InjectModel(AvailabilityRule.name)
    private readonly availabilityModel: Model<AvailabilityRuleDocument>,
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    private readonly tenantService: TenantsService,
  ) {}

  async createSpace(
    tenantId: string,
    payload: CreateSpaceDto,
  ): Promise<SpaceDocument> {
    return this.spaceModel.create({
      tenantId,
      name: payload.name,
      description: payload.description,
      ...(payload.slotDurationMinutes
        ? { slotDurationMinutes: payload.slotDurationMinutes }
        : {}),
      ...(payload.bufferMinutes !== undefined
        ? { bufferMinutes: payload.bufferMinutes }
        : {}),
    });
  }

  async getTenantSpaces(tenantId: string): Promise<SpaceDocument[]> {
    return this.spaceModel.find({ tenantId }).sort({ name: 1 }).exec();
  }

  async getTenantSpacesBySlug(slug: string) {
    const tenant = await this.tenantService.findBySlug(slug);
    return this.getTenantSpaces(tenant._id.toString());
  }

  async getSpaceBySlug(spaceId: string, slug: string) {
    const tenant = await this.tenantService.findBySlug(slug);
    const space = await this.spaceModel.findOne({
      _id: spaceId,
      tenantId: tenant._id,
    });
    if (!space) {
      throw new NotFoundException('Space not found for tenant');
    }
    return space;
  }

  async getSpaceOrThrow(spaceId: string, tenantId?: string) {
    const space = await this.spaceModel.findOne({
      _id: spaceId,
      ...(tenantId ? { tenantId } : {}),
    });
    if (!space) {
      throw new NotFoundException('Space not found');
    }
    return space;
  }

  async getAvailability(spaceId: string, tenantId?: string) {
    await this.getSpaceOrThrow(spaceId, tenantId);
    return this.availabilityModel
      .find({ spaceId, ...(tenantId ? { tenantId } : {}) })
      .sort({ dayOfWeek: 1, startTime: 1 })
      .exec();
  }

  async replaceAvailability(
    spaceId: string,
    tenantId: string,
    rules: AvailabilityRuleInputDto[],
  ) {
    const space = await this.getSpaceOrThrow(spaceId, tenantId);

    const normalizedRules = this.normalizeRules(space, rules);

    await this.availabilityModel.deleteMany({ spaceId, tenantId });
    if (normalizedRules.length) {
      await this.availabilityModel.insertMany(
        normalizedRules.map((rule) => ({
          ...rule,
          spaceId,
          tenantId,
        })),
      );
    }

    return this.getAvailability(spaceId, tenantId);
  }

  async generateSlots(spaceId: string, dateISO: string, tenantId?: string) {
    const date = DateTime.fromISO(dateISO, { zone: EGYPT_TIMEZONE });
    if (!date.isValid) {
      throw new BadRequestException('Invalid date provided');
    }

    const space = await this.getSpaceOrThrow(spaceId, tenantId);

    const dayStart = date.startOf('day');
    const dayEnd = dayStart.plus({ days: 1 });

    const dayOfWeek = dayStart.weekday === 7 ? 0 : dayStart.weekday;

    const rules = await this.availabilityModel
      .find({
        tenantId: space.tenantId,
        spaceId: space._id,
        dayOfWeek,
        isActive: true,
      })
      .lean();

    const bookings = await this.bookingModel
      .find({
        tenantId: space.tenantId,
        spaceId: space._id,
        status: BookingStatus.confirmed,
        start: {
          $gte: dayStart.toUTC().toJSDate(),
          $lt: dayEnd.toUTC().toJSDate(),
        },
      })
      .lean();

    const slots = this.calculateSlots(
      space,
      rules.map((rule) => ({
        startTime: rule.startTime,
        endTime: rule.endTime,
        isActive: rule.isActive,
      })),
      bookings.map((booking) => ({ start: booking.start, end: booking.end })),
      dayStart,
    );

    return {
      space: {
        id: space._id.toString(),
        name: space.name,
        description: space.description,
        slotDurationMinutes: space.slotDurationMinutes,
        bufferMinutes: space.bufferMinutes,
      },
      date: dayStart.setZone(EGYPT_TIMEZONE).toISODate(),
      slots,
    };
  }

  private normalizeRules(
    space: SpaceDocument,
    rules: AvailabilityRuleInputDto[],
  ): AvailabilityRuleInputDto[] {
    const groupedByDay = new Map<
      number,
      { start: number; end: number; source: AvailabilityRuleInputDto }[]
    >();

    const duration = space.slotDurationMinutes ?? 60;
    rules.forEach((rule) => {
      const start = this.timeToMinutes(rule.startTime);
      const end = this.timeToMinutes(rule.endTime);

      if (end <= start) {
        throw new BadRequestException(
          'Availability end time must be after start time',
        );
      }

      if (end - start < duration) {
        throw new BadRequestException(
          'Availability window shorter than slot duration',
        );
      }

      const list = groupedByDay.get(rule.dayOfWeek) ?? [];
      if (
        list.some((existing) =>
          this.isOverlap(existing.start, existing.end, start, end),
        )
      ) {
        throw new BadRequestException(
          'Overlapping availability for the same day',
        );
      }
      list.push({ start, end, source: rule });
      groupedByDay.set(rule.dayOfWeek, list);
    });

    return rules;
  }

  private calculateSlots(
    space: SpaceDocument,
    rules: Array<{ startTime: string; endTime: string; isActive: boolean }>,
    bookings: Array<{ start: Date; end: Date }>,
    dayStart: DateTime,
  ): SlotDto[] {
    const slotDuration = space.slotDurationMinutes ?? 60;
    const buffer = space.bufferMinutes ?? 0;
    const bufferStep = slotDuration + buffer;

    const bookingIntervals = bookings.map((booking) => ({
      start: DateTime.fromJSDate(booking.start).toMillis(),
      end: DateTime.fromJSDate(booking.end).toMillis(),
    }));

    const slots: SlotDto[] = [];

    for (const rule of rules) {
      if (!rule.isActive) continue;

      let cursor = this.timeToMinutes(rule.startTime);
      const limit = this.timeToMinutes(rule.endTime);

      while (cursor + slotDuration <= limit) {
        const slotStart = dayStart.plus({ minutes: cursor });
        const slotEnd = slotStart.plus({ minutes: slotDuration });

        const conflict = bookingIntervals.find((interval) =>
          this.isOverlap(
            interval.start,
            interval.end,
            slotStart.toMillis(),
            slotEnd.toMillis(),
          ),
        );

        if (!conflict) {
          slots.push({
            start: slotStart.setZone(EGYPT_TIMEZONE).toISO(),
            end: slotEnd.setZone(EGYPT_TIMEZONE).toISO(),
            isBooked: false,
          });
        }

        cursor += bufferStep;
      }
    }

    return slots.sort((a, b) => a.start.localeCompare(b.start));
  }

  private timeToMinutes(value: string): number {
    const [hours, minutes] = value.split(':').map(Number);
    return hours * 60 + minutes;
  }

  private isOverlap(
    startA: number,
    endA: number,
    startB: number,
    endB: number,
  ) {
    return Math.max(startA, startB) < Math.min(endA, endB);
  }
}
