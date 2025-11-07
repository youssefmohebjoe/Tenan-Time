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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const hash_security_1 = require("../../common/security/hash.security");
const token_service_1 = require("../../common/service/token.service");
const User_model_1 = require("../../DB/model/User.model");
const User_repository_service_1 = require("../../DB/repository/User.repository.service");
const tenants_service_1 = require("../tenants/tenants.service");
let AuthService = class AuthService {
    tokenService;
    tenantService;
    userRepositoryService;
    constructor(tokenService, tenantService, userRepositoryService) {
        this.tokenService = tokenService;
        this.tenantService = tenantService;
        this.userRepositoryService = userRepositoryService;
    }
    async register(dto) {
        const email = dto.email.toLowerCase();
        const tenantSlug = dto.tenantSlug?.toLowerCase();
        let tenantId;
        let tenantSlugForResponse;
        if (tenantSlug) {
            const tenant = await this.tenantService.ensureTenant(tenantSlug, dto.tenantName);
            tenantId = tenant._id;
            tenantSlugForResponse = tenant.slug;
        }
        await this.userRepositoryService.checkDuplicatedAccounts({
            email,
            ...(tenantId ? { tenantId } : {}),
        });
        const otp = this.generateOTP();
        const user = await this.userRepositoryService.create({
            email,
            password: dto.password,
            tenantId,
            firstName: dto.firstName,
            lastName: dto.lastName,
            phoneNumber: dto.phoneNumber,
            role: User_model_1.RoleTypes.user,
            confirmEmailOTP: otp.toString(),
        });
        return {
            message: 'Registered',
            data: {
                userId: user._id.toString(),
                tenantSlug: tenantSlugForResponse,
                otp,
            },
        };
    }
    async confirmEmail(dto) {
        const email = dto.email.toLowerCase();
        const tenantSlug = dto.tenantSlug?.toLowerCase();
        let tenantId;
        if (tenantSlug) {
            const tenant = await this.tenantService.findBySlug(tenantSlug);
            tenantId = tenant._id;
        }
        const filter = {
            email,
            confirmEmail: { $exists: false },
        };
        if (tenantId) {
            filter.tenantId = tenantId;
        }
        const user = await this.userRepositoryService.findOne({
            filter,
        });
        if (!user || !user.confirmEmailOTP) {
            throw new common_1.NotFoundException('Account not found or already confirmed');
        }
        if (!(0, hash_security_1.compareHash)(dto.OTP, user.confirmEmailOTP)) {
            throw new common_1.BadRequestException('Invalid OTP');
        }
        await this.userRepositoryService.updateOne({
            filter: { _id: user._id },
            data: {
                confirmEmail: new Date(),
                $unset: { confirmEmailOTP: 1 },
            },
        });
        return { message: 'Account confirmed successfully' };
    }
    async login(dto) {
        const email = dto.email.toLowerCase();
        const tenantSlug = dto.tenantSlug?.toLowerCase();
        let tenantId;
        if (tenantSlug) {
            const tenant = await this.tenantService.findBySlug(tenantSlug);
            tenantId = tenant._id;
        }
        const filter = { email };
        if (tenantId) {
            filter.tenantId = tenantId;
        }
        const user = await this.userRepositoryService.findOne({
            filter,
        });
        if (!user) {
            throw new common_1.NotFoundException('Account not found');
        }
        if (!user.confirmEmail) {
            throw new common_1.BadRequestException('Please confirm your email first');
        }
        this.ensurePassword(dto.password, user.password);
        return this.generateAuthTokens(user);
    }
    async adminLogin(dto) {
        const tenantSlug = dto.tenantSlug.toLowerCase();
        const tenant = await this.tenantService.findBySlug(tenantSlug);
        const admin = await this.userRepositoryService.findByEmailAndTenant(dto.email.toLowerCase(), tenant._id);
        if (!admin || admin.role !== User_model_1.RoleTypes.admin) {
            throw new common_1.NotFoundException('Admin account not found for tenant');
        }
        this.ensurePassword(dto.password, admin.password);
        return this.generateAuthTokens(admin);
    }
    async userSignup(dto) {
        const email = dto.email.toLowerCase();
        const tenantSlug = dto.tenantSlug?.toLowerCase();
        let tenantId;
        if (tenantSlug) {
            const tenant = await this.tenantService.findBySlug(tenantSlug);
            tenantId = tenant._id;
        }
        await this.userRepositoryService.checkDuplicatedAccounts({
            email,
            ...(tenantId ? { tenantId } : {}),
        });
        const user = await this.userRepositoryService.create({
            email,
            password: dto.password,
            tenantId,
            firstName: dto.firstName,
            lastName: dto.lastName,
            phoneNumber: dto.phoneNumber,
            role: User_model_1.RoleTypes.user,
        });
        return this.generateAuthTokens(user);
    }
    async userLogin(dto) {
        return this.login(dto);
    }
    ensurePassword(plain, hashed) {
        if (!(0, hash_security_1.compareHash)(plain, hashed)) {
            throw new common_1.BadRequestException('Invalid credentials');
        }
    }
    generateOTP() {
        return Math.floor(Math.random() * 900000 + 100000);
    }
    generateAuthTokens(user) {
        const accessToken = this.tokenService.sign({
            role: user.role,
            payload: {
                id: user._id,
                tenantId: user.tenantId,
                role: user.role,
            },
        });
        const refreshToken = this.tokenService.sign({
            role: user.role,
            type: token_service_1.TokenTypes.refresh,
            payload: {
                id: user._id,
                tenantId: user.tenantId,
                role: user.role,
            },
        });
        return {
            message: 'Authenticated',
            data: {
                user: {
                    id: user._id.toString(),
                    email: user.email,
                    role: user.role,
                    tenantId: user.tenantId ? user.tenantId.toString() : undefined,
                    firstName: user.firstName,
                    lastName: user.lastName,
                },
                tokens: {
                    accessToken,
                    refreshToken,
                    tokenType: user.role === User_model_1.RoleTypes.admin
                        ? token_service_1.BearerTypes.system
                        : token_service_1.BearerTypes.bearer,
                },
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [token_service_1.TokenService,
        tenants_service_1.TenantsService,
        User_repository_service_1.UserRepositoryService])
], AuthService);
//# sourceMappingURL=auth.service.js.map