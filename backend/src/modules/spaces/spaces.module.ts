import { Module } from '@nestjs/common';
import { AvailabilityRuleModel } from '../../DB/model/availability-rule.model';
import { BookingModel } from '../../DB/model/booking.model';
import { SpaceModel } from '../../DB/model/space.model';
import { TenantsModule } from '../tenants/tenants.module';
import { SpacesController } from './spaces.controller';
import { SpacesService } from './spaces.service';

@Module({
  imports: [SpaceModel, AvailabilityRuleModel, BookingModel, TenantsModule],
  controllers: [SpacesController],
  providers: [SpacesService],
  exports: [SpacesService],
})
export class SpacesModule {}
