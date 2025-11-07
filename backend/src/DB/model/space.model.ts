import { MongooseModule, Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
import { Tenant } from './tenant.model';

@Schema({
  timestamps: true,
})
export class Space {
  @Prop({
    type: MongooseSchema.Types.ObjectId,
    ref: Tenant.name,
    required: true,
  })
  tenantId: Types.ObjectId;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ trim: true })
  description?: string;

  @Prop({ type: Number, min: 5, default: 60 })
  slotDurationMinutes: number;

  @Prop({ type: Number, min: 0, max: 1440, default: 0 })
  bufferMinutes: number;

  @Prop({ type: Object, default: {} })
  metadata?: Record<string, unknown>;
}

export type SpaceDocument = HydratedDocument<Space>;
export const SpaceSchema = SchemaFactory.createForClass(Space);

export const SpaceModel = MongooseModule.forFeatureAsync([
  {
    name: Space.name,
    useFactory: () => {
      SpaceSchema.index({ tenantId: 1, name: 1 }, { unique: true });
      return SpaceSchema;
    },
  },
]);
