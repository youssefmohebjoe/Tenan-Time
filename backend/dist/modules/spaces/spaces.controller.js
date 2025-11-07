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
exports.SpacesController = void 0;
const common_1 = require("@nestjs/common");
const auth_decorator_1 = require("../../common/decorators/auth.decorator");
const user_decorator_1 = require("../../common/decorators/user.decorator");
const custom_pipe_1 = require("../../common/pipes/custom.pipe");
const User_model_1 = require("../../DB/model/User.model");
const create_space_dto_1 = require("./dto/create-space.dto");
const slots_query_dto_1 = require("./dto/slots-query.dto");
const upsert_availability_dto_1 = require("./dto/upsert-availability.dto");
const spaces_service_1 = require("./spaces.service");
let SpacesController = class SpacesController {
    spacesService;
    constructor(spacesService) {
        this.spacesService = spacesService;
    }
    async createSpace(user, dto) {
        const tenantId = user.tenantId?.toString();
        if (!tenantId) {
            throw new common_1.BadRequestException('Admin is not associated with a tenant');
        }
        const space = await this.spacesService.createSpace(tenantId, dto);
        const payload = space.toObject();
        return {
            data: {
                id: space._id.toString(),
                name: payload.name,
                description: payload.description,
                slotDurationMinutes: payload.slotDurationMinutes,
                bufferMinutes: payload.bufferMinutes,
                tenantId: payload.tenantId?.toString?.() ?? payload.tenantId,
            },
        };
    }
    async tenantSpaces(user) {
        const tenantId = user.tenantId?.toString();
        if (!tenantId) {
            throw new common_1.BadRequestException('Admin is not associated with a tenant');
        }
        const spaces = await this.spacesService.getTenantSpaces(tenantId);
        return {
            data: spaces.map((space) => ({
                id: space._id.toString(),
                name: space.name,
                description: space.description,
                slotDurationMinutes: space.slotDurationMinutes,
                bufferMinutes: space.bufferMinutes,
            })),
        };
    }
    async getAvailability(user, spaceId) {
        const tenantId = user.tenantId?.toString();
        if (!tenantId) {
            throw new common_1.BadRequestException('Admin is not associated with a tenant');
        }
        const availability = await this.spacesService.getAvailability(spaceId, tenantId);
        return { data: availability };
    }
    async setAvailability(user, spaceId, dto) {
        const tenantId = user.tenantId?.toString();
        if (!tenantId) {
            throw new common_1.BadRequestException('Admin is not associated with a tenant');
        }
        const availability = await this.spacesService.replaceAvailability(spaceId, tenantId, dto.rules);
        return { data: availability };
    }
    async getSlotsForTenant(user, spaceId, query) {
        const tenantId = user.tenantId?.toString();
        if (!tenantId) {
            throw new common_1.BadRequestException('Admin is not associated with a tenant');
        }
        const result = await this.spacesService.generateSlots(spaceId, query.date, tenantId);
        return { data: result };
    }
    async publicSpaces(slug) {
        const spaces = await this.spacesService.getTenantSpacesBySlug(slug);
        return {
            data: spaces.map((space) => ({
                id: space._id.toString(),
                name: space.name,
                description: space.description,
                slotDurationMinutes: space.slotDurationMinutes,
                bufferMinutes: space.bufferMinutes,
            })),
        };
    }
    async publicSlots(slug, spaceId, query) {
        const space = await this.spacesService.getSpaceBySlug(spaceId, slug);
        const result = await this.spacesService.generateSlots(spaceId, query.date, space.tenantId.toString());
        return { data: result };
    }
};
exports.SpacesController = SpacesController;
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Post)('spaces'),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, create_space_dto_1.CreateSpaceDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "createSpace", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Get)('spaces'),
    __param(0, (0, user_decorator_1.User)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "tenantSpaces", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Get)('spaces/:spaceId/availability'),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Param)('spaceId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "getAvailability", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Put)('spaces/:spaceId/availability'),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Param)('spaceId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, upsert_availability_dto_1.UpsertAvailabilityDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "setAvailability", null);
__decorate([
    (0, auth_decorator_1.Auth)([User_model_1.RoleTypes.admin]),
    (0, common_1.Get)('spaces/:spaceId/slots'),
    __param(0, (0, user_decorator_1.User)()),
    __param(1, (0, common_1.Param)('spaceId')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, slots_query_dto_1.SlotsQueryDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "getSlotsForTenant", null);
__decorate([
    (0, common_1.Get)('tenants/:slug/spaces'),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "publicSpaces", null);
__decorate([
    (0, common_1.Get)('tenants/:slug/spaces/:spaceId/slots'),
    __param(0, (0, common_1.Param)('slug')),
    __param(1, (0, common_1.Param)('spaceId')),
    __param(2, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, slots_query_dto_1.SlotsQueryDto]),
    __metadata("design:returntype", Promise)
], SpacesController.prototype, "publicSlots", null);
exports.SpacesController = SpacesController = __decorate([
    (0, common_1.UsePipes)(new custom_pipe_1.CustomValidationPipe({ whitelist: true, forbidNonWhitelisted: true })),
    (0, common_1.Controller)(),
    __metadata("design:paramtypes", [spaces_service_1.SpacesService])
], SpacesController);
//# sourceMappingURL=spaces.controller.js.map