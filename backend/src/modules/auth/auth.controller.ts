import {
  Body,
  Controller,
  HttpCode,
  Patch,
  Post,
  UsePipes,
} from '@nestjs/common';
import { CustomValidationPipe } from 'src/common/pipes/custom.pipe';
import { AuthService } from './auth.service';
import {
  AdminLoginDto,
  ConfirmEmailOtpDto,
  RegisterUserDto,
  UserLoginDto,
  UserSignupDto,
} from './dto/auth.dto';

@UsePipes(
  new CustomValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
)
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterUserDto) {
    return this.authService.register(dto);
  }

  @Patch('confirm-email')
  confirmEmail(@Body() dto: ConfirmEmailOtpDto) {
    return this.authService.confirmEmail(dto);
  }

  @HttpCode(200)
  @Post('login')
  login(@Body() dto: UserLoginDto) {
    return this.authService.login(dto);
  }

  @HttpCode(200)
  @Post('admin/login')
  adminLogin(@Body() dto: AdminLoginDto) {
    return this.authService.adminLogin(dto);
  }

  @Post('users/signup')
  userSignup(@Body() dto: UserSignupDto) {
    return this.authService.userSignup(dto);
  }

  @HttpCode(200)
  @Post('users/login')
  userLogin(@Body() dto: UserLoginDto) {
    return this.authService.userLogin(dto);
  }
}
