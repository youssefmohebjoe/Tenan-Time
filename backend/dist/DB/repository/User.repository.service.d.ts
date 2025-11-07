import { DbRepository } from './db.repository';
import { FilterQuery, Model, Types } from 'mongoose';
export declare class UserRepositoryService<TDocument> extends DbRepository<TDocument> {
    readonly userModel: Model<TDocument>;
    constructor(userModel: Model<TDocument>);
    checkDuplicatedAccounts(data: FilterQuery<TDocument>): Promise<null>;
    findByEmailAndTenant(email: string, tenantId: Types.ObjectId): Promise<TDocument | null>;
    findAdminsByTenant(tenantId: Types.ObjectId): Promise<TDocument[]>;
}
