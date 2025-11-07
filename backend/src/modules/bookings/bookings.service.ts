import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DateTime } from 'luxon';
import { Model } from 'mongoose';
import { EGYPT_TIMEZONE } from '../../common/constants/timezone';
import {
  Booking,
  BookingDocument,
  BookingStatus,
} from '../../DB/model/booking.model';
import { RoleTypes, UserDocument } from '../../DB/model/User.model';
import { SpacesService } from '../spaces/spaces.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    private readonly spacesService: SpacesService,
  ) {}

  async createBooking(user: UserDocument, dto: CreateBookingDto) {
    const space = await this.spacesService.getSpaceOrThrow(dto.spaceId);
    const tenantId = space.tenantId.toString();

    const startDate = DateTime.fromISO(dto.start, { setZone: true });
    if (!startDate.isValid) {
      throw new ConflictException('Invalid start date');
    }
    const startLocal = startDate.setZone(EGYPT_TIMEZONE);
    const startUtc = startLocal.toUTC();

    const { slots } = await this.spacesService.generateSlots(
      space._id.toString(),
      startLocal.toISODate(),
    );

    const slot = slots.find((item) => {
      const slotStart = DateTime.fromISO(item.start, { setZone: true });
      return slotStart.toUTC().toMillis() === startUtc.toMillis();
    });

    if (!slot || slot.isBooked) {
      throw new ConflictException('Slot no longer available');
    }

    const slotEnd = DateTime.fromISO(slot.end, { setZone: true }).toUTC();

    const userConflict = await this.bookingModel.findOne({
      userId: user._id,
      status: BookingStatus.confirmed,
      start: { $lt: slotEnd.toJSDate() },
      end: { $gt: startUtc.toJSDate() },
    });

    if (userConflict) {
      throw new ConflictException('You already have a booking at this time');
    }

    try {
      const booking = await this.bookingModel.create({
        tenantId,
        userId: user._id,
        spaceId: space._id,
        start: startUtc.toJSDate(),
        end: slotEnd.toJSDate(),
        status: BookingStatus.confirmed,
      });
      return booking.toObject();
    } catch (error: any) {
      if (error?.code === 11000) {
        throw new ConflictException('Slot already booked');
      }
      throw error;
    }
  }

  async listMyBookings(user: UserDocument) {
    return this.bookingModel
      .find({
        userId: user._id,
        status: BookingStatus.confirmed,
      })
      .sort({ start: 1 })
      .populate('spaceId', 'name description')
      .lean();
  }

  async tenantBookings(user: UserDocument) {
    if (user.role !== RoleTypes.admin) {
      throw new ForbiddenException('Only admins can list tenant bookings');
    }

    return this.bookingModel
      .find({ tenantId: user.tenantId, status: BookingStatus.confirmed })
      .sort({ start: 1 })
      .populate('spaceId', 'name')
      .populate('userId', 'firstName lastName email')
      .lean();
  }

  async cancelBooking(user: UserDocument, bookingId: string) {
    const filter: Record<string, unknown> = {
      _id: bookingId,
    };

    if (user.role === RoleTypes.user) {
      filter.userId = user._id;
    } else {
      filter.tenantId = user.tenantId;
    }

    const booking = await this.bookingModel.findOne(filter);

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    booking.status = BookingStatus.cancelled;
    await booking.save();
    return booking.toObject();
  }
}
