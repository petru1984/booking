import { Specialist } from './specialist.entity';
export declare class WorkingHours {
    id: number;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    isActive: boolean;
    specialist: Specialist;
    specialistId: number;
}
