import { Company } from './company.entity';
import { User } from '../users/user.entity';
import { WorkingHours } from './working-hours.entity';
import { Appointment } from '../appointments/appointment.entity';
export declare class Specialist {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialization: string;
    isActive: boolean;
    createdAt: Date;
    company: Company;
    companyId: number;
    user: User;
    userId: number;
    workingHours: WorkingHours[];
    appointments: Appointment[];
}
