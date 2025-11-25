import { User } from '../users/user.entity';
import { Service } from './service.entity';
import { Specialist } from './specialist.entity';
export declare class Company {
    id: number;
    name: string;
    description: string;
    address: string;
    phone: string;
    email: string;
    logoUrl: string;
    isActive: boolean;
    createdAt: Date;
    user: User;
    userId: number;
    services: Service[];
    specialists: Specialist[];
}
