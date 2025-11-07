import { Controller, Get } from '@nestjs/common';
import { TenantsService } from './tenants.service';

@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  async getTenants() {
    const tenants = await this.tenantsService.findAll();
    return {
      data: tenants.map((tenant) => ({
        id: tenant._id?.toString?.() ?? tenant._id,
        name: tenant.name,
        slug: tenant.slug,
        timezone: tenant.timezone,
      })),
    };
  }
}
