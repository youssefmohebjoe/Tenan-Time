import {
  MongooseModule,
  Prop,
  Schema,
  SchemaFactory,
  Virtual,
} from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Tenant } from './tenant.model';
import { generateHash } from 'src/common/security/hash.security';

export enum GenderTypes {
  male = 'male',
  female = 'female',
}
export enum RoleTypes {
  admin = 'admin',
  user = 'user',
}

@Schema({
  timestamps: true,
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
})
export class User {
  @Virtual({
    get(this: User) {
      return this.firstName + ' ' + this.lastName;
    },
    set(this: User, value: string) {
      const [firstName, lastName] = value.split(' ');
      this.firstName = firstName;
      this.lastName = lastName;
    },
  })
  username: string;

  @Prop({ required: true, minlength: 2, maxlength: 50, trim: true })
  firstName: string;

  @Prop({ required: true, minlength: 2, maxlength: 50, trim: true })
  lastName: string;

  @Prop({ required: true, lowercase: true, trim: true, unique: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Tenant.name,
  })
  tenantId?: Types.ObjectId;

  @Prop()
  phoneNumber: string;

  @Prop()
  address: string;

  @Prop({ type: Date })
  DOB: Date;

  @Prop({ type: Date })
  confirmEmail: Date;

  @Prop({ type: Date })
  changeCredentialsTime: Date;

  @Prop()
  confirmEmailOTP: string;

  @Prop({ type: String, enum: GenderTypes, default: GenderTypes.male })
  gender: GenderTypes;

  @Prop({ type: String, enum: RoleTypes, default: RoleTypes.user })
  role: RoleTypes;
}

export type UserDocument = HydratedDocument<User>;
export const UserSchema = SchemaFactory.createForClass(User);
// UserSchema.pre("save", function (next) {
//     if (this.isModified()) {
//         this.password = generateHash(this.password);
//     }
//     return next()
// })

// export const UserModel = MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]);

export const UserModel = MongooseModule.forFeatureAsync([
  {
    name: User.name,
    useFactory() {
      UserSchema.pre('save', function (next) {
        if (this.isModified('password')) {
          this.password = generateHash(this.password);
        }

        if (this.isModified('confirmEmailOTP')) {
          this.confirmEmailOTP = generateHash(this.confirmEmailOTP);
        }

        return next();
      });
      return UserSchema;
    },
  },
]);
