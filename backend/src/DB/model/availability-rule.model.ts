import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Space } from './space.model';
import { Tenant } from './tenant.model';

@Schema({
  timestamps: true,
  toObject: { virtuals: true },
  toJSON: { virtuals: true },
})
export class AvailabilityRule {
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

  @Prop({ type: Number, min: 0, max: 6, required: true })
  dayOfWeek: number;

  @Prop({ required: true })
  startTime: string; // HH:mm

  @Prop({ required: true })
  endTime: string; // HH:mm

  @Prop({ default: true })
  isActive: boolean;
}

export type AvailabilityRuleDocument = HydratedDocument<AvailabilityRule>;
export const AvailabilityRuleSchema =
  SchemaFactory.createForClass(AvailabilityRule);

export const AvailabilityRuleModel = MongooseModule.forFeatureAsync([
  {
    name: AvailabilityRule.name,
    useFactory: () => {
      AvailabilityRuleSchema.index(
        { tenantId: 1, spaceId: 1, dayOfWeek: 1, startTime: 1, endTime: 1 },
        { unique: true },
      );
      return AvailabilityRuleSchema;
    },
  },
]);
