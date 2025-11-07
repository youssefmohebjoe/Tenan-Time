import { AuthService } from './auth.service';
import { AdminLoginDto, ConfirmEmailOtpDto, RegisterUserDto, UserLoginDto, UserSignupDto } from './dto/auth.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterUserDto): Promise<{
        message: string;
        data: {
            userId: string;
            tenantSlug: string | undefined;
            otp: number;
        };
    }>;
    confirmEmail(dto: ConfirmEmailOtpDto): Promise<{
        message: string;
    }>;
    login(dto: UserLoginDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: import("../../DB/model/User.model").RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: import("../../common/service/token.service").BearerTypes;
            };
        };
    }>;
    adminLogin(dto: AdminLoginDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: import("../../DB/model/User.model").RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: import("../../common/service/token.service").BearerTypes;
            };
        };
    }>;
    userSignup(dto: UserSignupDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: import("../../DB/model/User.model").RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: import("../../common/service/token.service").BearerTypes;
            };
        };
    }>;
    userLogin(dto: UserLoginDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: import("../../DB/model/User.model").RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: import("../../common/service/token.service").BearerTypes;
            };
        };
    }>;
}
