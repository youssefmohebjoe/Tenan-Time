import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { Tenant, TenantDocument } from '../../DB/model/tenant.model';

@Injectable()
export class TenantsService {
  constructor(
    @InjectModel(Tenant.name)
    private readonly tenantModel: Model<TenantDocument>,
  ) {}

  async findAll(): Promise<TenantDocument[]> {
    return this.tenantModel.find().sort({ name: 1 }).exec();
  }

  async findBySlug(slug: string): Promise<TenantDocument> {
    const tenant = await this.tenantModel.findOne({
      slug,
    } as FilterQuery<TenantDocument>);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return tenant;
  }

  async findBySlugOptional(slug: string): Promise<TenantDocument | null> {
    return this.tenantModel.findOne({
      slug,
    } as FilterQuery<TenantDocument>);
  }

  async ensureTenant(
    slug: string,
    tenantName?: string,
  ): Promise<TenantDocument> {
    const existing = await this.findBySlugOptional(slug);
    if (existing) {
      return existing;
    }

    if (!tenantName) {
      throw new BadRequestException(
        'Tenant does not exist. Provide tenantName to create one.',
      );
    }

    return this.tenantModel.create({
      name: tenantName,
      slug,
    });
  }

  async findById(id: string): Promise<TenantDocument> {
    const tenant = await this.tenantModel.findById(id);
    if (!tenant) {
      throw new NotFoundException('Tenant not found');
    }
    return tenant;
  }
}
