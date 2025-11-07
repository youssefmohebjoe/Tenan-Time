"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const luxon_1 = require("luxon");
const mongoose_2 = require("mongoose");
const timezone_1 = require("../../common/constants/timezone");
const availability_rule_model_1 = require("../../DB/model/availability-rule.model");
const booking_model_1 = require("../../DB/model/booking.model");
const space_model_1 = require("../../DB/model/space.model");
const tenants_service_1 = require("../tenants/tenants.service");
let SpacesService = class SpacesService {
    spaceModel;
    availabilityModel;
    bookingModel;
    tenantService;
    constructor(spaceModel, availabilityModel, bookingModel, tenantService) {
        this.spaceModel = spaceModel;
        this.availabilityModel = availabilityModel;
        this.bookingModel = bookingModel;
        this.tenantService = tenantService;
    }
    async createSpace(tenantId, payload) {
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
    async getTenantSpaces(tenantId) {
        return this.spaceModel.find({ tenantId }).sort({ name: 1 }).exec();
    }
    async getTenantSpacesBySlug(slug) {
        const tenant = await this.tenantService.findBySlug(slug);
        return this.getTenantSpaces(tenant._id.toString());
    }
    async getSpaceBySlug(spaceId, slug) {
        const tenant = await this.tenantService.findBySlug(slug);
        const space = await this.spaceModel.findOne({
            _id: spaceId,
            tenantId: tenant._id,
        });
        if (!space) {
            throw new common_1.NotFoundException('Space not found for tenant');
        }
        return space;
    }
    async getSpaceOrThrow(spaceId, tenantId) {
        const space = await this.spaceModel.findOne({
            _id: spaceId,
            ...(tenantId ? { tenantId } : {}),
        });
        if (!space) {
            throw new common_1.NotFoundException('Space not found');
        }
        return space;
    }
    async getAvailability(spaceId, tenantId) {
        await this.getSpaceOrThrow(spaceId, tenantId);
        return this.availabilityModel
            .find({ spaceId, ...(tenantId ? { tenantId } : {}) })
            .sort({ dayOfWeek: 1, startTime: 1 })
            .exec();
    }
    async replaceAvailability(spaceId, tenantId, rules) {
        const space = await this.getSpaceOrThrow(spaceId, tenantId);
        const normalizedRules = this.normalizeRules(space, rules);
        await this.availabilityModel.deleteMany({ spaceId, tenantId });
        if (normalizedRules.length) {
            await this.availabilityModel.insertMany(normalizedRules.map((rule) => ({
                ...rule,
                spaceId,
                tenantId,
            })));
        }
        return this.getAvailability(spaceId, tenantId);
    }
    async generateSlots(spaceId, dateISO, tenantId) {
        const date = luxon_1.DateTime.fromISO(dateISO, { zone: timezone_1.EGYPT_TIMEZONE });
        if (!date.isValid) {
            throw new common_1.BadRequestException('Invalid date provided');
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
            status: booking_model_1.BookingStatus.confirmed,
            start: {
                $gte: dayStart.toUTC().toJSDate(),
                $lt: dayEnd.toUTC().toJSDate(),
            },
        })
            .lean();
        const slots = this.calculateSlots(space, rules.map((rule) => ({
            startTime: rule.startTime,
            endTime: rule.endTime,
            isActive: rule.isActive,
        })), bookings.map((booking) => ({ start: booking.start, end: booking.end })), dayStart);
        return {
            space: {
                id: space._id.toString(),
                name: space.name,
                description: space.description,
                slotDurationMinutes: space.slotDurationMinutes,
                bufferMinutes: space.bufferMinutes,
            },
            date: dayStart.setZone(timezone_1.EGYPT_TIMEZONE).toISODate(),
            slots,
        };
    }
    normalizeRules(space, rules) {
        const groupedByDay = new Map();
        const duration = space.slotDurationMinutes ?? 60;
        rules.forEach((rule) => {
            const start = this.timeToMinutes(rule.startTime);
            const end = this.timeToMinutes(rule.endTime);
            if (end <= start) {
                throw new common_1.BadRequestException('Availability end time must be after start time');
            }
            if (end - start < duration) {
                throw new common_1.BadRequestException('Availability window shorter than slot duration');
            }
            const list = groupedByDay.get(rule.dayOfWeek) ?? [];
            if (list.some((existing) => this.isOverlap(existing.start, existing.end, start, end))) {
                throw new common_1.BadRequestException('Overlapping availability for the same day');
            }
            list.push({ start, end, source: rule });
            groupedByDay.set(rule.dayOfWeek, list);
        });
        return rules;
    }
    calculateSlots(space, rules, bookings, dayStart) {
        const slotDuration = space.slotDurationMinutes ?? 60;
        const buffer = space.bufferMinutes ?? 0;
        const bufferStep = slotDuration + buffer;
        const bookingIntervals = bookings.map((booking) => ({
            start: luxon_1.DateTime.fromJSDate(booking.start).toMillis(),
            end: luxon_1.DateTime.fromJSDate(booking.end).toMillis(),
        }));
        const slots = [];
        for (const rule of rules) {
            if (!rule.isActive)
                continue;
            let cursor = this.timeToMinutes(rule.startTime);
            const limit = this.timeToMinutes(rule.endTime);
            while (cursor + slotDuration <= limit) {
                const slotStart = dayStart.plus({ minutes: cursor });
                const slotEnd = slotStart.plus({ minutes: slotDuration });
                const conflict = bookingIntervals.find((interval) => this.isOverlap(interval.start, interval.end, slotStart.toMillis(), slotEnd.toMillis()));
                if (!conflict) {
                    slots.push({
                        start: slotStart.setZone(timezone_1.EGYPT_TIMEZONE).toISO(),
                        end: slotEnd.setZone(timezone_1.EGYPT_TIMEZONE).toISO(),
                        isBooked: false,
                    });
                }
                cursor += bufferStep;
            }
        }
        return slots.sort((a, b) => a.start.localeCompare(b.start));
    }
    timeToMinutes(value) {
        const [hours, minutes] = value.split(':').map(Number);
        return hours * 60 + minutes;
    }
    isOverlap(startA, endA, startB, endB) {
        return Math.max(startA, startB) < Math.min(endA, endB);
    }
};
exports.SpacesService = SpacesService;
exports.SpacesService = SpacesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(space_model_1.Space.name)),
    __param(1, (0, mongoose_1.InjectModel)(availability_rule_model_1.AvailabilityRule.name)),
    __param(2, (0, mongoose_1.InjectModel)(booking_model_1.Booking.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model,
        mongoose_2.Model,
        tenants_service_1.TenantsService])
], SpacesService);
//# sourceMappingURL=spaces.service.js.map