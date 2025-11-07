import {
  IsEmail,
  IsOptional,
  IsString,
  IsStrongPassword,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { IsMatchPassword } from 'src/common/decorators/password.decorator';

export class AdminLoginDto {
  @IsEmail()
  email: string;

  @IsString()
  tenantSlug: string;

  @IsStrongPassword()
  password: string;
}

export class UserSignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  tenantSlug?: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  firstName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(50)
  lastName: string;

  @IsString()
  @IsOptional()
  phoneNumber?: string;

  @IsStrongPassword()
  password: string;

  @IsMatchPassword('password')
  confirmPassword: string;
}

export class RegisterUserDto extends UserSignupDto {
  @IsString()
  @IsOptional()
  @MinLength(2)
  @MaxLength(100)
  tenantName?: string;
}

export class UserLoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  tenantSlug?: string;

  @IsStrongPassword()
  password: string;
}

export class ConfirmEmailOtpDto {
  @IsEmail()
  email: string;

  @IsString()
  @IsOptional()
  tenantSlug?: string;

  @Matches(/^\d{6}$/)
  OTP: string;
}
