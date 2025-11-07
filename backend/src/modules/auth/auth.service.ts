import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { FilterQuery } from 'mongoose';
import { compareHash } from 'src/common/security/hash.security';
import {
  BearerTypes,
  TokenService,
  TokenTypes,
} from 'src/common/service/token.service';
import { RoleTypes, UserDocument } from 'src/DB/model/User.model';
import { UserRepositoryService } from 'src/DB/repository/User.repository.service';
import { TenantsService } from '../tenants/tenants.service';
import {
  AdminLoginDto,
  ConfirmEmailOtpDto,
  RegisterUserDto,
  UserLoginDto,
  UserSignupDto,
} from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly tokenService: TokenService,
    private readonly tenantService: TenantsService,
    private readonly userRepositoryService: UserRepositoryService<UserDocument>,
  ) {}

  async register(dto: RegisterUserDto) {
    const email = dto.email.toLowerCase();
    const tenantSlug = dto.tenantSlug?.toLowerCase();

    let tenantId: FilterQuery<UserDocument>['tenantId'] | undefined;
    let tenantSlugForResponse: string | undefined;

    if (tenantSlug) {
      const tenant = await this.tenantService.ensureTenant(
        tenantSlug,
        dto.tenantName,
      );
      tenantId = tenant._id;
      tenantSlugForResponse = tenant.slug;
    }

    await this.userRepositoryService.checkDuplicatedAccounts({
      email,
      ...(tenantId ? { tenantId } : {}),
    } as FilterQuery<UserDocument>);

    const otp = this.generateOTP();

    const user = await this.userRepositoryService.create({
      email,
      password: dto.password,
      tenantId,
      firstName: dto.firstName,
      lastName: dto.lastName,
      phoneNumber: dto.phoneNumber,
      role: RoleTypes.user,
      confirmEmailOTP: otp.toString(),
    } as never);

    return {
      message: 'Registered',
      data: {
        userId: user._id.toString(),
        tenantSlug: tenantSlugForResponse,
        otp,
      },
    };
  }

  async confirmEmail(dto: ConfirmEmailOtpDto) {
    const email = dto.email.toLowerCase();
    const tenantSlug = dto.tenantSlug?.toLowerCase();

    let tenantId: FilterQuery<UserDocument>['tenantId'] | undefined;
    if (tenantSlug) {
      const tenant = await this.tenantService.findBySlug(tenantSlug);
      tenantId = tenant._id;
    }

    const filter: FilterQuery<UserDocument> = {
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
      throw new NotFoundException('Account not found or already confirmed');
    }

    if (!compareHash(dto.OTP, user.confirmEmailOTP)) {
      throw new BadRequestException('Invalid OTP');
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

  async login(dto: UserLoginDto) {
    const email = dto.email.toLowerCase();
    const tenantSlug = dto.tenantSlug?.toLowerCase();

    let tenantId: FilterQuery<UserDocument>['tenantId'] | undefined;
    if (tenantSlug) {
      const tenant = await this.tenantService.findBySlug(tenantSlug);
      tenantId = tenant._id;
    }

    const filter: FilterQuery<UserDocument> = { email };
    if (tenantId) {
      filter.tenantId = tenantId;
    }

    const user = await this.userRepositoryService.findOne({
      filter,
    });

    if (!user) {
      throw new NotFoundException('Account not found');
    }

    if (!user.confirmEmail) {
      throw new BadRequestException('Please confirm your email first');
    }

    this.ensurePassword(dto.password, user.password);

    return this.generateAuthTokens(user);
  }

  async adminLogin(dto: AdminLoginDto) {
    const tenantSlug = dto.tenantSlug.toLowerCase();
    const tenant = await this.tenantService.findBySlug(tenantSlug);

    const admin = await this.userRepositoryService.findByEmailAndTenant(
      dto.email.toLowerCase(),
      tenant._id,
    );

    if (!admin || admin.role !== RoleTypes.admin) {
      throw new NotFoundException('Admin account not found for tenant');
    }

    this.ensurePassword(dto.password, admin.password);

    return this.generateAuthTokens(admin);
  }

  async userSignup(dto: UserSignupDto) {
    const email = dto.email.toLowerCase();
    const tenantSlug = dto.tenantSlug?.toLowerCase();

    let tenantId: FilterQuery<UserDocument>['tenantId'] | undefined;
    if (tenantSlug) {
      const tenant = await this.tenantService.findBySlug(tenantSlug);
      tenantId = tenant._id;
    }

    await this.userRepositoryService.checkDuplicatedAccounts({
      email,
      ...(tenantId ? { tenantId } : {}),
    } as FilterQuery<UserDocument>);

    const user = await this.userRepositoryService.create({
      email,
      password: dto.password,
      tenantId,
      firstName: dto.firstName,
      lastName: dto.lastName,
      phoneNumber: dto.phoneNumber,
      role: RoleTypes.user,
    } as never);

    return this.generateAuthTokens(user);
  }

  async userLogin(dto: UserLoginDto) {
    return this.login(dto);
  }

  private ensurePassword(plain: string, hashed: string) {
    if (!compareHash(plain, hashed)) {
      throw new BadRequestException('Invalid credentials');
    }
  }

  private generateOTP(): number {
    return Math.floor(Math.random() * 900000 + 100000);
  }

  private generateAuthTokens(user: UserDocument) {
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
      type: TokenTypes.refresh,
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
          tokenType:
            user.role === RoleTypes.admin
              ? BearerTypes.system
              : BearerTypes.bearer,
        },
      },
    };
  }
}
