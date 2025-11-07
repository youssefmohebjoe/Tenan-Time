import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from 'jsonwebtoken';
import { Types } from 'mongoose';
import { RoleTypes, UserDocument } from 'src/DB/model/User.model';
import { UserRepositoryService } from 'src/DB/repository/User.repository.service';

export enum TokenTypes {
  access = 'access',
  refresh = 'refresh',
}

export enum BearerTypes {
  system = 'System', // admin
  bearer = 'Bearer', // user
}

interface ITokenPayload extends JwtPayload {
  id: Types.ObjectId;
  tenantId?: Types.ObjectId;
  role: RoleTypes;
}

interface IGenerateToken {
  payload: ITokenPayload;
  role?: RoleTypes;
  type?: TokenTypes;
  expiresIn?: number;
}

interface IVerifyToken {
  authorization: string;
  type?: TokenTypes;
}

@Injectable()
export class TokenService {
  constructor(
    private readonly userRepositoryService: UserRepositoryService<UserDocument>,
    private readonly jwtService: JwtService,
  ) {}

  sign({
    payload,
    type = TokenTypes.access,
    role = RoleTypes.user,
    expiresIn = parseInt(process.env.EXPIRES_ACCESS_IN!),
  }: IGenerateToken) {
    const { accessSignature, refreshSignature } = this.getSignature(role);
    return this.jwtService.sign(payload, {
      secret: type === TokenTypes.access ? accessSignature : refreshSignature,
      expiresIn:
        type === TokenTypes.access
          ? expiresIn
          : parseInt(process.env.EXPIRES_REFRESH_IN!),
    });
  }

  async verifyToken({ authorization, type = TokenTypes.access }: IVerifyToken) {
    try {
      const [bearer, token] = authorization?.split(' ') || [];
      if (!bearer || !token) {
        throw new BadRequestException('Missing token');
      }

      const { accessSignature, refreshSignature } = this.getSignature(
        bearer === BearerTypes.system ? RoleTypes.admin : RoleTypes.user,
      );
      const decoded = this.jwtService.verify<ITokenPayload>(token, {
        secret: type === TokenTypes.access ? accessSignature : refreshSignature,
      });

      if (!decoded?.id) {
        throw new UnauthorizedException('Unauthenticated user');
      }

      const user = await this.userRepositoryService.findOne({
        filter: { _id: decoded.id },
      });

      if (!user) {
        throw new NotFoundException('Not a registered account');
      }

      if (
        decoded.iat &&
        user.changeCredentialsTime?.getTime() >= decoded.iat * 1000
      ) {
        throw new BadRequestException('Expired session');
      }

      return user;
    } catch (error) {
      if (
        error instanceof BadRequestException ||
        error instanceof UnauthorizedException ||
        error instanceof NotFoundException
      ) {
        throw error;
      }
      throw new InternalServerErrorException(
        error instanceof Error ? error.message : 'Token verification failed',
      );
    }
  }

  private getSignature(role: RoleTypes): {
    accessSignature: string;
    refreshSignature: string;
  } {
    let accessSignature: string;
    let refreshSignature: string;

    switch (role) {
      case RoleTypes.admin:
        accessSignature = process.env.ADMIN_ACCESS_SIGNATURE!;
        refreshSignature = process.env.ADMIN_REFRESH_SIGNATURE!;
        break;

      default:
        accessSignature = process.env.USER_ACCESS_SIGNATURE!;
        refreshSignature = process.env.USER_REFRESH_SIGNATURE!;
        break;
    }
    return { accessSignature, refreshSignature };
  }
}
