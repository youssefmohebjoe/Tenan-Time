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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingModel = exports.BookingSchema = exports.Booking = exports.BookingStatus = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_model_1 = require("./tenant.model");
const space_model_1 = require("./space.model");
const User_model_1 = require("./User.model");
var BookingStatus;
(function (BookingStatus) {
    BookingStatus["confirmed"] = "confirmed";
    BookingStatus["cancelled"] = "cancelled";
})(BookingStatus || (exports.BookingStatus = BookingStatus = {}));
let Booking = class Booking {
    tenantId;
    spaceId;
    userId;
    start;
    end;
    status;
};
exports.Booking = Booking;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: tenant_model_1.Tenant.name,
        required: true,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Booking.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: space_model_1.Space.name,
        required: true,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Booking.prototype, "spaceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: mongoose_2.Schema.Types.ObjectId, ref: User_model_1.User.name, required: true }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Booking.prototype, "userId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", Date)
], Booking.prototype, "start", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date, required: true }),
    __metadata("design:type", Date)
], Booking.prototype, "end", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: BookingStatus, default: BookingStatus.confirmed }),
    __metadata("design:type", String)
], Booking.prototype, "status", void 0);
exports.Booking = Booking = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true },
    })
], Booking);
exports.BookingSchema = mongoose_1.SchemaFactory.createForClass(Booking);
exports.BookingModel = mongoose_1.MongooseModule.forFeatureAsync([
    {
        name: Booking.name,
        useFactory: () => {
            exports.BookingSchema.index({ tenantId: 1, spaceId: 1, start: 1 }, { unique: true });
            exports.BookingSchema.index({ tenantId: 1, userId: 1, start: 1 });
            return exports.BookingSchema;
        },
    },
]);
//# sourceMappingURL=booking.model.js.map