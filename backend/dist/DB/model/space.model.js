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
exports.SpaceModel = exports.SpaceSchema = exports.Space = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_model_1 = require("./tenant.model");
let Space = class Space {
    tenantId;
    name;
    description;
    slotDurationMinutes;
    bufferMinutes;
    metadata;
};
exports.Space = Space;
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: tenant_model_1.Tenant.name,
        required: true,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], Space.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], Space.prototype, "name", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], Space.prototype, "description", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, min: 5, default: 60 }),
    __metadata("design:type", Number)
], Space.prototype, "slotDurationMinutes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Number, min: 0, max: 1440, default: 0 }),
    __metadata("design:type", Number)
], Space.prototype, "bufferMinutes", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Object, default: {} }),
    __metadata("design:type", Object)
], Space.prototype, "metadata", void 0);
exports.Space = Space = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
    })
], Space);
exports.SpaceSchema = mongoose_1.SchemaFactory.createForClass(Space);
exports.SpaceModel = mongoose_1.MongooseModule.forFeatureAsync([
    {
        name: Space.name,
        useFactory: () => {
            exports.SpaceSchema.index({ tenantId: 1, name: 1 }, { unique: true });
            return exports.SpaceSchema;
        },
    },
]);
//# sourceMappingURL=space.model.js.map