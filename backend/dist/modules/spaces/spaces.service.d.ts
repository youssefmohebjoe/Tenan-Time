import { Model } from 'mongoose';
import { AvailabilityRule, AvailabilityRuleDocument } from '../../DB/model/availability-rule.model';
import { BookingDocument } from '../../DB/model/booking.model';
import { Space, SpaceDocument } from '../../DB/model/space.model';
import { TenantsService } from '../tenants/tenants.service';
import { CreateSpaceDto } from './dto/create-space.dto';
import { AvailabilityRuleInputDto } from './dto/upsert-availability.dto';
export interface SlotDto {
    start: string;
    end: string;
    isBooked: boolean;
}
export declare class SpacesService {
    private readonly spaceModel;
    private readonly availabilityModel;
    private readonly bookingModel;
    private readonly tenantService;
    constructor(spaceModel: Model<SpaceDocument>, availabilityModel: Model<AvailabilityRuleDocument>, bookingModel: Model<BookingDocument>, tenantService: TenantsService);
    createSpace(tenantId: string, payload: CreateSpaceDto): Promise<SpaceDocument>;
    getTenantSpaces(tenantId: string): Promise<SpaceDocument[]>;
    getTenantSpacesBySlug(slug: string): Promise<(import("mongoose").Document<unknown, {}, Space, {}, {}> & Space & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    })[]>;
    getSpaceBySlug(spaceId: string, slug: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Space, {}, {}> & Space & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Space, {}, {}> & Space & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getSpaceOrThrow(spaceId: string, tenantId?: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Space, {}, {}> & Space & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, Space, {}, {}> & Space & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    getAvailability(spaceId: string, tenantId?: string): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, AvailabilityRule, {}, {}> & AvailabilityRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, AvailabilityRule, {}, {}> & AvailabilityRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    replaceAvailability(spaceId: string, tenantId: string, rules: AvailabilityRuleInputDto[]): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, AvailabilityRule, {}, {}> & AvailabilityRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, {}, {}> & import("mongoose").Document<unknown, {}, AvailabilityRule, {}, {}> & AvailabilityRule & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    generateSlots(spaceId: string, dateISO: string, tenantId?: string): Promise<{
        space: {
            id: string;
            name: string;
            description: string | undefined;
            slotDurationMinutes: number;
            bufferMinutes: number;
        };
        date: any;
        slots: SlotDto[];
    }>;
    private normalizeRules;
    private calculateSlots;
    private timeToMinutes;
    private isOverlap;
}
