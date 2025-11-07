import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Query,
  UsePipes,
} from '@nestjs/common';
import { Auth } from '../../common/decorators/auth.decorator';
import { User } from '../../common/decorators/user.decorator';
import { CustomValidationPipe } from '../../common/pipes/custom.pipe';
import { RoleTypes, UserDocument } from '../../DB/model/User.model';
import { CreateSpaceDto } from './dto/create-space.dto';
import { SlotsQueryDto } from './dto/slots-query.dto';
import { UpsertAvailabilityDto } from './dto/upsert-availability.dto';
import { SpacesService } from './spaces.service';

@UsePipes(
  new CustomValidationPipe({ whitelist: true, forbidNonWhitelisted: true }),
)
@Controller()
export class SpacesController {
  constructor(private readonly spacesService: SpacesService) {}

  @Auth([RoleTypes.admin])
  @Post('spaces')
  async createSpace(@User() user: UserDocument, @Body() dto: CreateSpaceDto) {
    const tenantId = user.tenantId?.toString();
    if (!tenantId) {
      throw new BadRequestException('Admin is not associated with a tenant');
    }
    const space = await this.spacesService.createSpace(tenantId, dto);
    const payload = space.toObject();
    return {
      data: {
        id: space._id.toString(),
        name: payload.name,
        description: payload.description,
        slotDurationMinutes: payload.slotDurationMinutes,
        bufferMinutes: payload.bufferMinutes,
        tenantId: payload.tenantId?.toString?.() ?? payload.tenantId,
      },
    };
  }

  @Auth([RoleTypes.admin])
  @Get('spaces')
  async tenantSpaces(@User() user: UserDocument) {
    const tenantId = user.tenantId?.toString();
    if (!tenantId) {
      throw new BadRequestException('Admin is not associated with a tenant');
    }
    const spaces = await this.spacesService.getTenantSpaces(tenantId);
    return {
      data: spaces.map((space) => ({
        id: space._id.toString(),
        name: space.name,
        description: space.description,
        slotDurationMinutes: space.slotDurationMinutes,
        bufferMinutes: space.bufferMinutes,
      })),
    };
  }

  @Auth([RoleTypes.admin])
  @Get('spaces/:spaceId/availability')
  async getAvailability(
    @User() user: UserDocument,
    @Param('spaceId') spaceId: string,
  ) {
    const tenantId = user.tenantId?.toString();
    if (!tenantId) {
      throw new BadRequestException('Admin is not associated with a tenant');
    }
    const availability = await this.spacesService.getAvailability(
      spaceId,
      tenantId,
    );
    return { data: availability };
  }

  @Auth([RoleTypes.admin])
  @Put('spaces/:spaceId/availability')
  async setAvailability(
    @User() user: UserDocument,
    @Param('spaceId') spaceId: string,
    @Body() dto: UpsertAvailabilityDto,
  ) {
    const tenantId = user.tenantId?.toString();
    if (!tenantId) {
      throw new BadRequestException('Admin is not associated with a tenant');
    }
    const availability = await this.spacesService.replaceAvailability(
      spaceId,
      tenantId,
      dto.rules,
    );
    return { data: availability };
  }

  @Auth([RoleTypes.admin])
  @Get('spaces/:spaceId/slots')
  async getSlotsForTenant(
    @User() user: UserDocument,
    @Param('spaceId') spaceId: string,
    @Query() query: SlotsQueryDto,
  ) {
    const tenantId = user.tenantId?.toString();
    if (!tenantId) {
      throw new BadRequestException('Admin is not associated with a tenant');
    }
    const result = await this.spacesService.generateSlots(
      spaceId,
      query.date,
      tenantId,
    );
    return { data: result };
  }

  @Get('tenants/:slug/spaces')
  async publicSpaces(@Param('slug') slug: string) {
    const spaces = await this.spacesService.getTenantSpacesBySlug(slug);
    return {
      data: spaces.map((space) => ({
        id: space._id.toString(),
        name: space.name,
        description: space.description,
        slotDurationMinutes: space.slotDurationMinutes,
        bufferMinutes: space.bufferMinutes,
      })),
    };
  }

  @Get('tenants/:slug/spaces/:spaceId/slots')
  async publicSlots(
    @Param('slug') slug: string,
    @Param('spaceId') spaceId: string,
    @Query() query: SlotsQueryDto,
  ) {
    const space = await this.spacesService.getSpaceBySlug(spaceId, slug);
    const result = await this.spacesService.generateSlots(
      spaceId,
      query.date,
      space.tenantId.toString(),
    );
    return { data: result };
  }
}
