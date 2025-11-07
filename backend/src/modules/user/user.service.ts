import { Injectable } from '@nestjs/common';
import { UserDocument } from 'src/DB/model/User.model';

@Injectable()
export class UserService {
  constructor() {}

  profile(user: UserDocument) {
    return { message: 'Profile data', data: { user } };
  }
}
