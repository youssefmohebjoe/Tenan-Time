import {
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class CreateSpaceDto {
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string;

  @IsInt()
  @Min(5)
  @IsOptional()
  slotDurationMinutes?: number;

  @IsInt()
  @Min(0)
  @IsOptional()
  bufferMinutes?: number;
}
