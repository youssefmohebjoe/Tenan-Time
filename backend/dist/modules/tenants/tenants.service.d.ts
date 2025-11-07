import { Model } from 'mongoose';
import { TenantDocument } from '../../DB/model/tenant.model';
export declare class TenantsService {
    private readonly tenantModel;
    constructor(tenantModel: Model<TenantDocument>);
    findAll(): Promise<TenantDocument[]>;
    findBySlug(slug: string): Promise<TenantDocument>;
    findBySlugOptional(slug: string): Promise<TenantDocument | null>;
    ensureTenant(slug: string, tenantName?: string): Promise<TenantDocument>;
    findById(id: string): Promise<TenantDocument>;
}
