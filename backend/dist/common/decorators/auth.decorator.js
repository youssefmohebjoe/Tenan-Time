"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Auth = Auth;
const common_1 = require("@nestjs/common");
const roles_decorator_1 = require("./roles.decorator");
const authentication_guard_1 = require("../Guards/authentication/authentication.guard");
const authorization_guard_1 = require("../Guards/authorization/authorization.guard");
function Auth(roles) {
    return (0, common_1.applyDecorators)((0, roles_decorator_1.Roles)(roles), (0, common_1.UseGuards)(authentication_guard_1.AuthenticationGuard, authorization_guard_1.AuthorizationGuard));
}
//# sourceMappingURL=auth.decorator.js.map