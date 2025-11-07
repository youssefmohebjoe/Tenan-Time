"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidateHeaderMiddleware = void 0;
const common_1 = require("@nestjs/common");
let ValidateHeaderMiddleware = class ValidateHeaderMiddleware {
    use(req, res, next) {
        console.log('Hi middleware');
        if (req.headers.authorization?.split(' ')?.length != 2) {
            return res.status(400).json({ message: 'In-valid authorization header' });
        }
        return next();
    }
};
exports.ValidateHeaderMiddleware = ValidateHeaderMiddleware;
exports.ValidateHeaderMiddleware = ValidateHeaderMiddleware = __decorate([
    (0, common_1.Injectable)()
], ValidateHeaderMiddleware);
//# sourceMappingURL=Validate.header.middleware.js.map