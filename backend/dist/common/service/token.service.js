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
exports.TokenService = exports.BearerTypes = exports.TokenTypes = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const User_model_1 = require("../../DB/model/User.model");
const User_repository_service_1 = require("../../DB/repository/User.repository.service");
var TokenTypes;
(function (TokenTypes) {
    TokenTypes["access"] = "access";
    TokenTypes["refresh"] = "refresh";
})(TokenTypes || (exports.TokenTypes = TokenTypes = {}));
var BearerTypes;
(function (BearerTypes) {
    BearerTypes["system"] = "System";
    BearerTypes["bearer"] = "Bearer";
})(BearerTypes || (exports.BearerTypes = BearerTypes = {}));
let TokenService = class TokenService {
    userRepositoryService;
    jwtService;
    constructor(userRepositoryService, jwtService) {
        this.userRepositoryService = userRepositoryService;
        this.jwtService = jwtService;
    }
    sign({ payload, type = TokenTypes.access, role = User_model_1.RoleTypes.user, expiresIn = parseInt(process.env.EXPIRES_ACCESS_IN), }) {
        const { accessSignature, refreshSignature } = this.getSignature(role);
        return this.jwtService.sign(payload, {
            secret: type === TokenTypes.access ? accessSignature : refreshSignature,
            expiresIn: type === TokenTypes.access
                ? expiresIn
                : parseInt(process.env.EXPIRES_REFRESH_IN),
        });
    }
    async verifyToken({ authorization, type = TokenTypes.access }) {
        try {
            const [bearer, token] = authorization?.split(' ') || [];
            if (!bearer || !token) {
                throw new common_1.BadRequestException('Missing token');
            }
            const { accessSignature, refreshSignature } = this.getSignature(bearer === BearerTypes.system ? User_model_1.RoleTypes.admin : User_model_1.RoleTypes.user);
            const decoded = this.jwtService.verify(token, {
                secret: type === TokenTypes.access ? accessSignature : refreshSignature,
            });
            if (!decoded?.id) {
                throw new common_1.UnauthorizedException('Unauthenticated user');
            }
            const user = await this.userRepositoryService.findOne({
                filter: { _id: decoded.id },
            });
            if (!user) {
                throw new common_1.NotFoundException('Not a registered account');
            }
            if (decoded.iat &&
                user.changeCredentialsTime?.getTime() >= decoded.iat * 1000) {
                throw new common_1.BadRequestException('Expired session');
            }
            return user;
        }
        catch (error) {
            if (error instanceof common_1.BadRequestException ||
                error instanceof common_1.UnauthorizedException ||
                error instanceof common_1.NotFoundException) {
                throw error;
            }
            throw new common_1.InternalServerErrorException(error instanceof Error ? error.message : 'Token verification failed');
        }
    }
    getSignature(role) {
        let accessSignature;
        let refreshSignature;
        switch (role) {
            case User_model_1.RoleTypes.admin:
                accessSignature = process.env.ADMIN_ACCESS_SIGNATURE;
                refreshSignature = process.env.ADMIN_REFRESH_SIGNATURE;
                break;
            default:
                accessSignature = process.env.USER_ACCESS_SIGNATURE;
                refreshSignature = process.env.USER_REFRESH_SIGNATURE;
                break;
        }
        return { accessSignature, refreshSignature };
    }
};
exports.TokenService = TokenService;
exports.TokenService = TokenService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [User_repository_service_1.UserRepositoryService,
        jwt_1.JwtService])
], TokenService);
//# sourceMappingURL=token.service.js.map