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
exports.TenantsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_model_1 = require("../../DB/model/tenant.model");
let TenantsService = class TenantsService {
    tenantModel;
    constructor(tenantModel) {
        this.tenantModel = tenantModel;
    }
    async findAll() {
        return this.tenantModel.find().sort({ name: 1 }).exec();
    }
    async findBySlug(slug) {
        const tenant = await this.tenantModel.findOne({
            slug,
        });
        if (!tenant) {
            throw new common_1.NotFoundException('Tenant not found');
        }
        return tenant;
    }
    async findBySlugOptional(slug) {
        return this.tenantModel.findOne({
            slug,
        });
    }
    async ensureTenant(slug, tenantName) {
        const existing = await this.findBySlugOptional(slug);
        if (existing) {
            return existing;
        }
        if (!tenantName) {
            throw new common_1.BadRequestException('Tenant does not exist. Provide tenantName to create one.');
        }
        return this.tenantModel.create({
            name: tenantName,
            slug,
        });
    }
    async findById(id) {
        const tenant = await this.tenantModel.findById(id);
        if (!tenant) {
            throw new common_1.NotFoundException('Tenant not found');
        }
        return tenant;
    }
};
exports.TenantsService = TenantsService;
exports.TenantsService = TenantsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(tenant_model_1.Tenant.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], TenantsService);
//# sourceMappingURL=tenants.service.js.map