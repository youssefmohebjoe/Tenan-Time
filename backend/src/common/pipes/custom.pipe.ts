import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
  ValidationPipeOptions,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

@Injectable()
export class CustomValidationPipe implements PipeTransform<unknown> {
  constructor(private readonly options?: ValidationPipeOptions) {}

  async transform(
    value: unknown,
    { metatype }: ArgumentMetadata,
  ): Promise<unknown> {
    if (!metatype || this.isPrimitive(metatype)) {
      return value;
    }
    const object = plainToInstance(metatype, value);
    const errors = await validate(object, this.options);
    if (errors.length > 0) {
      throw new BadRequestException(errors);
    }
    return object;
  }

  private isPrimitive(metatype: unknown): boolean {
    const primitives: Array<StringConstructor | BooleanConstructor | NumberConstructor | ArrayConstructor | ObjectConstructor> =
      [String, Boolean, Number, Array, Object];
    return primitives.some((primitive) => primitive === metatype);
  }
}
