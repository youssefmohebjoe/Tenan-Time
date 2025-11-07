import { UserDocument } from '../../DB/model/User.model';
import { CreateSpaceDto } from './dto/create-space.dto';
import { SlotsQueryDto } from './dto/slots-query.dto';
import { UpsertAvailabilityDto } from './dto/upsert-availability.dto';
import { SpacesService } from './spaces.service';
export declare class SpacesController {
    private readonly spacesService;
    constructor(spacesService: SpacesService);
    createSpace(user: UserDocument, dto: CreateSpaceDto): Promise<{
        data: {
            id: string;
            name: string;
            description: string | undefined;
            slotDurationMinutes: number;
            bufferMinutes: number;
            tenantId: string;
        };
    }>;
    tenantSpaces(user: UserDocument): Promise<{
        data: {
            id: string;
            name: string;
            description: string | undefined;
            slotDurationMinutes: number;
            bufferMinutes: number;
        }[];
    }>;
    getAvailability(user: UserDocument, spaceId: string): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../../DB/model/availability-rule.model").AvailabilityRule, {}, {}> & import("../../DB/model/availability-rule.model").AvailabilityRule & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../../DB/model/availability-rule.model").AvailabilityRule, {}, {}> & import("../../DB/model/availability-rule.model").AvailabilityRule & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
    }>;
    setAvailability(user: UserDocument, spaceId: string, dto: UpsertAvailabilityDto): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("../../DB/model/availability-rule.model").AvailabilityRule, {}, {}> & import("../../DB/model/availability-rule.model").AvailabilityRule & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }, {}, {}> & import("mongoose").Document<unknown, {}, import("../../DB/model/availability-rule.model").AvailabilityRule, {}, {}> & import("../../DB/model/availability-rule.model").AvailabilityRule & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
    }>;
    getSlotsForTenant(user: UserDocument, spaceId: string, query: SlotsQueryDto): Promise<{
        data: {
            space: {
                id: string;
                name: string;
                description: string | undefined;
                slotDurationMinutes: number;
                bufferMinutes: number;
            };
            date: any;
            slots: import("./spaces.service").SlotDto[];
        };
    }>;
    publicSpaces(slug: string): Promise<{
        data: {
            id: string;
            name: string;
            description: string | undefined;
            slotDurationMinutes: number;
            bufferMinutes: number;
        }[];
    }>;
    publicSlots(slug: string, spaceId: string, query: SlotsQueryDto): Promise<{
        data: {
            space: {
                id: string;
                name: string;
                description: string | undefined;
                slotDurationMinutes: number;
                bufferMinutes: number;
            };
            date: any;
            slots: import("./spaces.service").SlotDto[];
        };
    }>;
}
