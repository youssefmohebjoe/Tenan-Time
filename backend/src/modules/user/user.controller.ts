import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from 'src/common/decorators/user.decorator';
import { RoleTypes, UserDocument } from 'src/DB/model/User.model';
import { Auth } from 'src/common/decorators/auth.decorator';
import { WatchInterceptor } from 'src/common/interceptors/watch.request.interceptor';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseInterceptors(WatchInterceptor)
  @Auth([RoleTypes.user])
  @Get('profile')
  profile(@User() user: UserDocument) {
    return this.userService.profile(user);
  }
}
