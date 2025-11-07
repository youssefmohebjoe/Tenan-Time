"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalAuthenticationModule = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const User_model_1 = require("../../DB/model/User.model");
const User_repository_service_1 = require("../../DB/repository/User.repository.service");
const token_service_1 = require("../service/token.service");
let GlobalAuthenticationModule = class GlobalAuthenticationModule {
};
exports.GlobalAuthenticationModule = GlobalAuthenticationModule;
exports.GlobalAuthenticationModule = GlobalAuthenticationModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [User_model_1.UserModel],
        providers: [User_repository_service_1.UserRepositoryService, jwt_1.JwtService, token_service_1.TokenService],
        exports: [User_model_1.UserModel, User_repository_service_1.UserRepositoryService, jwt_1.JwtService, token_service_1.TokenService],
    })
], GlobalAuthenticationModule);
//# sourceMappingURL=authentication.global.module.js.map