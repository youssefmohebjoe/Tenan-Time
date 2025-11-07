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
exports.UserRepositoryService = void 0;
const common_1 = require("@nestjs/common");
const db_repository_1 = require("./db.repository");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const User_model_1 = require("../model/User.model");
let UserRepositoryService = class UserRepositoryService extends db_repository_1.DbRepository {
    userModel;
    constructor(userModel) {
        super(userModel);
        this.userModel = userModel;
    }
    async checkDuplicatedAccounts(data) {
        const checkUser = await this.findOne({ filter: data });
        if (checkUser) {
            throw new common_1.ConflictException('Email already exists');
        }
        return null;
    }
    async findByEmailAndTenant(email, tenantId) {
        return this.findOne({
            filter: { email, tenantId },
        });
    }
    async findAdminsByTenant(tenantId) {
        return this.userModel.find({
            tenantId,
            role: User_model_1.RoleTypes.admin,
        });
    }
};
exports.UserRepositoryService = UserRepositoryService;
exports.UserRepositoryService = UserRepositoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(User_model_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], UserRepositoryService);
//# sourceMappingURL=User.repository.service.js.map