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
exports.UserModel = exports.UserSchema = exports.User = exports.RoleTypes = exports.GenderTypes = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const tenant_model_1 = require("./tenant.model");
const hash_security_1 = require("../../common/security/hash.security");
var GenderTypes;
(function (GenderTypes) {
    GenderTypes["male"] = "male";
    GenderTypes["female"] = "female";
})(GenderTypes || (exports.GenderTypes = GenderTypes = {}));
var RoleTypes;
(function (RoleTypes) {
    RoleTypes["admin"] = "admin";
    RoleTypes["user"] = "user";
})(RoleTypes || (exports.RoleTypes = RoleTypes = {}));
let User = class User {
    username;
    firstName;
    lastName;
    email;
    password;
    tenantId;
    phoneNumber;
    address;
    DOB;
    confirmEmail;
    changeCredentialsTime;
    confirmEmailOTP;
    gender;
    role;
};
exports.User = User;
__decorate([
    (0, mongoose_1.Virtual)({
        get() {
            return this.firstName + ' ' + this.lastName;
        },
        set(value) {
            const [firstName, lastName] = value.split(' ');
            this.firstName = firstName;
            this.lastName = lastName;
        },
    }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, minlength: 2, maxlength: 50, trim: true }),
    __metadata("design:type", String)
], User.prototype, "firstName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, minlength: 2, maxlength: 50, trim: true }),
    __metadata("design:type", String)
], User.prototype, "lastName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, lowercase: true, trim: true, unique: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], User.prototype, "password", void 0);
__decorate([
    (0, mongoose_1.Prop)({
        type: mongoose_2.Schema.Types.ObjectId,
        ref: tenant_model_1.Tenant.name,
    }),
    __metadata("design:type", mongoose_2.Types.ObjectId)
], User.prototype, "tenantId", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], User.prototype, "phoneNumber", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], User.prototype, "address", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], User.prototype, "DOB", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], User.prototype, "confirmEmail", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: Date }),
    __metadata("design:type", Date)
], User.prototype, "changeCredentialsTime", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], User.prototype, "confirmEmailOTP", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: GenderTypes, default: GenderTypes.male }),
    __metadata("design:type", String)
], User.prototype, "gender", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: String, enum: RoleTypes, default: RoleTypes.user }),
    __metadata("design:type", String)
], User.prototype, "role", void 0);
exports.User = User = __decorate([
    (0, mongoose_1.Schema)({
        timestamps: true,
        toObject: { virtuals: true },
        toJSON: { virtuals: true },
    })
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
exports.UserModel = mongoose_1.MongooseModule.forFeatureAsync([
    {
        name: User.name,
        useFactory() {
            exports.UserSchema.pre('save', function (next) {
                if (this.isModified('password')) {
                    this.password = (0, hash_security_1.generateHash)(this.password);
                }
                if (this.isModified('confirmEmailOTP')) {
                    this.confirmEmailOTP = (0, hash_security_1.generateHash)(this.confirmEmailOTP);
                }
                return next();
            });
            return exports.UserSchema;
        },
    },
]);
//# sourceMappingURL=User.model.js.map