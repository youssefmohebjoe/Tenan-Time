import { TenantsService } from './tenants.service';
export declare class TenantsController {
    private readonly tenantsService;
    constructor(tenantsService: TenantsService);
    getTenants(): Promise<{
        data: {
            id: string;
            name: string;
            slug: string;
            timezone: string | undefined;
        }[];
    }>;
}
