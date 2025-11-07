export declare class AdminLoginDto {
    email: string;
    tenantSlug: string;
    password: string;
}
export declare class UserSignupDto {
    email: string;
    tenantSlug?: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    password: string;
    confirmPassword: string;
}
export declare class RegisterUserDto extends UserSignupDto {
    tenantName?: string;
}
export declare class UserLoginDto {
    email: string;
    tenantSlug?: string;
    password: string;
}
export declare class ConfirmEmailOtpDto {
    email: string;
    tenantSlug?: string;
    OTP: string;
}
