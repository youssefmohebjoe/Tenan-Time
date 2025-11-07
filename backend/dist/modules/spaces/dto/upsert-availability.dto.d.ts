export declare class AvailabilityRuleInputDto {
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    isActive: boolean;
}
export declare class UpsertAvailabilityDto {
    rules: AvailabilityRuleInputDto[];
}
