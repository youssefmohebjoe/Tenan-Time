import { Module } from '@nestjs/common';
import { BookingModel } from '../../DB/model/booking.model';
import { SpacesModule } from '../spaces/spaces.module';
import { BookingsController } from './bookings.controller';
import { BookingsService } from './bookings.service';

@Module({
  imports: [BookingModel, SpacesModule],
  controllers: [BookingsController],
  providers: [BookingsService],
})
export class BookingsModule {}
