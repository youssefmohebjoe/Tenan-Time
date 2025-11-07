import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Tenant } from './tenant.model';
import { Space } from './space.model';
import { User } from './User.model';

export enum BookingStatus {
  confirmed = 'confirmed',
  cancelled = 'cancelled',
}

@Schema({
  timestamps: true,
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
})
export class Booking {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Tenant.name,
    required: true,
  })
  tenantId: Types.ObjectId;

  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Space.name,
    required: true,
  })
  spaceId: Types.ObjectId;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: User.name, required: true })
  userId: Types.ObjectId;

  @Prop({ type: Date, required: true })
  start: Date;

  @Prop({ type: Date, required: true })
  end: Date;

  @Prop({ type: String, enum: BookingStatus, default: BookingStatus.confirmed })
  status: BookingStatus;
}

export type BookingDocument = HydratedDocument<Booking>;
export const BookingSchema = SchemaFactory.createForClass(Booking);

export const BookingModel = MongooseModule.forFeatureAsync([
  {
    name: Booking.name,
    useFactory: () => {
      BookingSchema.index(
        { tenantId: 1, spaceId: 1, start: 1 },
        { unique: true },
      );
      BookingSchema.index({ tenantId: 1, userId: 1, start: 1 });
      return BookingSchema;
    },
  },
]);
