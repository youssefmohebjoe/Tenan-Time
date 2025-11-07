"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpacesModule = void 0;
const common_1 = require("@nestjs/common");
const availability_rule_model_1 = require("../../DB/model/availability-rule.model");
const booking_model_1 = require("../../DB/model/booking.model");
const space_model_1 = require("../../DB/model/space.model");
const tenants_module_1 = require("../tenants/tenants.module");
const spaces_controller_1 = require("./spaces.controller");
const spaces_service_1 = require("./spaces.service");
let SpacesModule = class SpacesModule {
};
exports.SpacesModule = SpacesModule;
exports.SpacesModule = SpacesModule = __decorate([
    (0, common_1.Module)({
        imports: [space_model_1.SpaceModel, availability_rule_model_1.AvailabilityRuleModel, booking_model_1.BookingModel, tenants_module_1.TenantsModule],
        controllers: [spaces_controller_1.SpacesController],
        providers: [spaces_service_1.SpacesService],
        exports: [spaces_service_1.SpacesService],
    })
], SpacesModule);
//# sourceMappingURL=spaces.module.js.map