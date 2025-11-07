import { IsISO8601, IsMongoId } from 'class-validator';

export class CreateBookingDto {
  @IsMongoId()
  spaceId: string;

  @IsISO8601({ strict: true })
  start: string;
}
