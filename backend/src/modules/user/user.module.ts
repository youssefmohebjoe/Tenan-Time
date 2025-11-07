import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { UserService } from './user.service';
import { ValidateHeaderMiddleware } from 'src/common/middleware/service/Validate.header.middleware';
import { UserController } from './user.controller';
import { setDefaultLanguage } from 'src/common/middleware/function/setLanguage.function.middleware';

@Module({
  imports: [],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(setDefaultLanguage, ValidateHeaderMiddleware)
      .exclude({ path: 'user/profile', method: RequestMethod.GET })
      .forRoutes(UserController);
  }
}
