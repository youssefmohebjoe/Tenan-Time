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
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const luxon_1 = require("luxon");
const mongoose_2 = require("mongoose");
const timezone_1 = require("../../common/constants/timezone");
const booking_model_1 = require("../../DB/model/booking.model");
const User_model_1 = require("../../DB/model/User.model");
const spaces_service_1 = require("../spaces/spaces.service");
let BookingsService = class BookingsService {
    bookingModel;
    spacesService;
    constructor(bookingModel, spacesService) {
        this.bookingModel = bookingModel;
        this.spacesService = spacesService;
    }
    async createBooking(user, dto) {
        const space = await this.spacesService.getSpaceOrThrow(dto.spaceId);
        const tenantId = space.tenantId.toString();
        const startDate = luxon_1.DateTime.fromISO(dto.start, { setZone: true });
        if (!startDate.isValid) {
            throw new common_1.ConflictException('Invalid start date');
        }
        const startLocal = startDate.setZone(timezone_1.EGYPT_TIMEZONE);
        const startUtc = startLocal.toUTC();
        const { slots } = await this.spacesService.generateSlots(space._id.toString(), startLocal.toISODate());
        const slot = slots.find((item) => {
            const slotStart = luxon_1.DateTime.fromISO(item.start, { setZone: true });
            return slotStart.toUTC().toMillis() === startUtc.toMillis();
        });
        if (!slot || slot.isBooked) {
            throw new common_1.ConflictException('Slot no longer available');
        }
        const slotEnd = luxon_1.DateTime.fromISO(slot.end, { setZone: true }).toUTC();
        const userConflict = await this.bookingModel.findOne({
            userId: user._id,
            status: booking_model_1.BookingStatus.confirmed,
            start: { $lt: slotEnd.toJSDate() },
            end: { $gt: startUtc.toJSDate() },
        });
        if (userConflict) {
            throw new common_1.ConflictException('You already have a booking at this time');
        }
        try {
            const booking = await this.bookingModel.create({
                tenantId,
                userId: user._id,
                spaceId: space._id,
                start: startUtc.toJSDate(),
                end: slotEnd.toJSDate(),
                status: booking_model_1.BookingStatus.confirmed,
            });
            return booking.toObject();
        }
        catch (error) {
            if (error?.code === 11000) {
                throw new common_1.ConflictException('Slot already booked');
            }
            throw error;
        }
    }
    async listMyBookings(user) {
        return this.bookingModel
            .find({
            userId: user._id,
            status: booking_model_1.BookingStatus.confirmed,
        })
            .sort({ start: 1 })
            .populate('spaceId', 'name description')
            .lean();
    }
    async tenantBookings(user) {
        if (user.role !== User_model_1.RoleTypes.admin) {
            throw new common_1.ForbiddenException('Only admins can list tenant bookings');
        }
        return this.bookingModel
            .find({ tenantId: user.tenantId, status: booking_model_1.BookingStatus.confirmed })
            .sort({ start: 1 })
            .populate('spaceId', 'name')
            .populate('userId', 'firstName lastName email')
            .lean();
    }
    async cancelBooking(user, bookingId) {
        const filter = {
            _id: bookingId,
        };
        if (user.role === User_model_1.RoleTypes.user) {
            filter.userId = user._id;
        }
        else {
            filter.tenantId = user.tenantId;
        }
        const booking = await this.bookingModel.findOne(filter);
        if (!booking) {
            throw new common_1.NotFoundException('Booking not found');
        }
        booking.status = booking_model_1.BookingStatus.cancelled;
        await booking.save();
        return booking.toObject();
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(booking_model_1.Booking.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        spaces_service_1.SpacesService])
], BookingsService);
//# sourceMappingURL=bookings.service.js.map