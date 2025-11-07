import { ConflictException, Injectable } from '@nestjs/common';
import { DbRepository } from './db.repository';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, Types } from 'mongoose';
import { RoleTypes, User } from '../model/User.model';

@Injectable()
export class UserRepositoryService<TDocument> extends DbRepository<TDocument> {
  constructor(@InjectModel(User.name) readonly userModel: Model<TDocument>) {
    super(userModel);
  }

  async checkDuplicatedAccounts(data: FilterQuery<TDocument>): Promise<null> {
    const checkUser = await this.findOne({ filter: data });
    if (checkUser) {
      throw new ConflictException('Email already exists');
    }
    return null;
  }

  async findByEmailAndTenant(
    email: string,
    tenantId: Types.ObjectId,
  ): Promise<TDocument | null> {
    return this.findOne({
      filter: { email, tenantId } as FilterQuery<TDocument>,
    });
  }

  async findAdminsByTenant(tenantId: Types.ObjectId): Promise<TDocument[]> {
    return this.userModel.find({
      tenantId,
      role: RoleTypes.admin,
    } as FilterQuery<TDocument>);
  }
}
