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
exports.BookingsController = void 0;
const common_1 = require("@nestjs/common");
const auth_decorator_1 = require("../../common/decorators/auth.decorator");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const custom_pipe_1 = require("../../common/pipes/custom.pipe");
const User_model_1 = require("../../DB/model/User.model");
const bookings_service_1 = require("./bookings.service");
const create_booking_dto_1 = require("./dto/create-booking.dto");
let BookingsController = class BookingsController {
    bookingsService;
    constructor(bookingsService) {
        this.bookingsService = bookingsService;
    }
    async create(user, dto) {
        const booking = await this.bookingsService.createBooking(user, dto);
        return { data: booking };
    }
    async myBookings(user) {
        const bookings = await this.bookingsService.listMyBookings(user);
        return { data: bookings };
    }
    async tenantBookings(user) {
        const bookings = await this.bookingsService.tenantBookings(user);
        return { data: bookings };
    }
    async cancel(user, id) {
        const booking = await this.bookingsService.cancelBooking(user, id);
        return { data: booking };
    }
};
exports.BookingsController = BookingsController;
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.user]),
    (0, common_1.Post)(),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_booking_dto_1.CreateBookingDto]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "create", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.user]),
    (0, common_1.Get)('me'),
    __param(0, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "myBookings", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Get)(),
    __param(0, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "tenantBookings", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin, User_model_1.RoleTypes.user]),
    (0, common_1.Patch)(':id/cancel'),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], BookingsController.prototype, "cancel", null);
exports.BookingsController = BookingsController = __decorate([
    (0, common_1.UsePipes)(new custom_pipe_1.CustomValidationPipe({ whitelist: true, forbidNonWhitelisted: true })),
    (0, common_1.Controller)('bookings'),
    __metadata("design:paramtypes", [bookings_service_1.BookingsService])
], BookingsController);
//# sourceMappingURL=bookings.controller.js.map