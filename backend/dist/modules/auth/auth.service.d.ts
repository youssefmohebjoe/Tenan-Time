import { BearerTypes, TokenService } from 'src/common/service/token.service';
import { RoleTypes, UserDocument } from 'src/DB/model/User.model';
import { UserRepositoryService } from 'src/DB/repository/User.repository.service';
import { TenantsService } from '../tenants/tenants.service';
import { AdminLoginDto, ConfirmEmailOtpDto, RegisterUserDto, UserLoginDto, UserSignupDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly tokenService;
    private readonly tenantService;
    private readonly userRepositoryService;
    constructor(tokenService: TokenService, tenantService: TenantsService, userRepositoryService: UserRepositoryService<UserDocument>);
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
                role: RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: BearerTypes;
            };
        };
    }>;
    adminLogin(dto: AdminLoginDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: BearerTypes;
            };
        };
    }>;
    userSignup(dto: UserSignupDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: BearerTypes;
            };
        };
    }>;
    userLogin(dto: UserLoginDto): Promise<{
        message: string;
        data: {
            user: {
                id: string;
                email: string;
                role: RoleTypes;
                tenantId: string | undefined;
                firstName: string;
                lastName: string;
            };
            tokens: {
                accessToken: string;
                refreshToken: string;
                tokenType: BearerTypes;
            };
        };
    }>;
    private ensurePassword;
    private generateOTP;
    private generateAuthTokens;
}
