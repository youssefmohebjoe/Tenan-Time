import { ValidationOptions, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
export declare class IsMatchPasswordConstraint implements ValidatorConstraintInterface {
    validate(value: string, args: ValidationArguments): boolean;
    defaultMessage(): string;
}
export declare function IsMatchPassword(matchWith: string, validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
