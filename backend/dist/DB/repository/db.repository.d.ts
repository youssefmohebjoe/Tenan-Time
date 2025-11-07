import { FilterQuery, Model, PopulateOptions, UpdateWriteOpResult } from 'mongoose';
export declare abstract class DbRepository<TDocument> {
    protected readonly model: Model<TDocument>;
    protected constructor(model: Model<TDocument>);
    create(data: Partial<TDocument>): Promise<TDocument>;
    findOne({ filter, populate, }: {
        filter?: FilterQuery<TDocument>;
        populate?: PopulateOptions[];
    }): Promise<TDocument | null>;
    updateOne({ filter, data, }: {
        filter: FilterQuery<TDocument>;
        data: any;
    }): Promise<UpdateWriteOpResult>;
}
