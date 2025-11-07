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
exports.AvailabilityRuleModel = exports.AvailabilityRuleSchema = exports.AvailabilityRule = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const space_model_1 = require("./space.model");
const tenant_model_1 = require("./tenant.model");
let AvailabilityRule = class AvailabilityRule {
    tenantId;
    spaceId;
    dayOfWeek;
    startTime;
    endTime;
    isActive;
};
exports.AvailabilityRule = AvailabilityRule;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: tenant_model_1.Tenant.name,
        required: true,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AvailabilityRule.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: space_model_1.Space.name,
        required: true,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], AvailabilityRule.prototype, "spaceId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, min: 0, max: 6, required: true }),
    __metadata("design:type", Number)
], AvailabilityRule.prototype, "dayOfWeek", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], AvailabilityRule.prototype, "startTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], AvailabilityRule.prototype, "endTime", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], AvailabilityRule.prototype, "isActive", void 0);
exports.AvailabilityRule = AvailabilityRule = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true },
    })
], AvailabilityRule);
exports.AvailabilityRuleSchema = mongoose_1.SchemaFactory.createForClass(AvailabilityRule);
exports.AvailabilityRuleModel = mongoose_1.MongooseModule.forFeatureAsync([
    {
        name: AvailabilityRule.name,
        useFactory: () => {
            exports.AvailabilityRuleSchema.index({ tenantId: 1, spaceId: 1, dayOfWeek: 1, startTime: 1, endTime: 1 }, { unique: true });
            return exports.AvailabilityRuleSchema;
        },
    },
]);
//# sourceMappingURL=availability-rule.model.js.map