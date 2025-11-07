import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UsePipes,
} from '@nestjs/common';
import { Auth } from '../../common/decorators/auth.decorator';
import { User } from '../../common/decorators/user.decorator';
import { CustomValidationPipe } from '../../common/pipes/custom.pipe';
import { RoleTypes, UserDocument } from '../../DB/model/User.model';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@UsePipes(
  new CustomValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
)
@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Auth([RoleTypes.user])
  @Post()
  async create(@User() user: UserDocument, @Body() dto: CreateBookingDto) {
    const booking = await this.bookingsService.createBooking(user, dto);
    return { data: booking };
  }

  @Auth([RoleTypes.user])
  @Get('me')
  async myBookings(@User() user: UserDocument) {
    const bookings = await this.bookingsService.listMyBookings(user);
    return { data: bookings };
  }

  @Auth([RoleTypes.admin])
  @Get()
  async tenantBookings(@User() user: UserDocument) {
    const bookings = await this.bookingsService.tenantBookings(user);
    return { data: bookings };
  }

  @Auth([RoleTypes.admin, RoleTypes.user])
  @Patch(':id/cancel')
  async cancel(@User() user: UserDocument, @Param('id') id: string) {
    const booking = await this.bookingsService.cancelBooking(user, id);
    return { data: booking };
  }
}
