import { PipeTransform, ArgumentMetadata, ValidationPipeOptions } from '@nestjs/common';
export declare class CustomValidationPipe implements PipeTransform<unknown> {
    private readonly options?;
    constructor(options?: ValidationPipeOptions | undefined);
    transform(value: unknown, { metatype }: ArgumentMetadata): Promise<unknown>;
    private isPrimitive;
}
