import { Company } from './company.entity';
import { Category } from './category.entity';
import { Appointment } from '../appointments/appointment.entity';
export declare class Service {
    id: number;
    name: string;
    description: string;
    durationMinutes: number;
    price: number;
    isActive: boolean;
    createdAt: Date;
    company: Company;
    companyId: number;
    category: Category;
    categoryId: number;
    appointments: Appointment[];
}
