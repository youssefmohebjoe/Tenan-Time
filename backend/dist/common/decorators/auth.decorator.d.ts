import { RoleTypes } from 'src/DB/model/User.model';
export declare function Auth(roles: RoleTypes[]): <TFunction extends Function, Y>(target: TFunction | object, propertyKey?: string | symbol, descriptor?: TypedPropertyDescriptor<Y>) => void;
