import { Company } from '../companies/company.entity';
import { Appointment } from '../appointments/appointment.entity';
export declare enum UserType {
    CLIENT = "client",
    PROVIDER = "provider",
    ADMIN = "admin"
}
export declare class User {
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    userType: UserType;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    companies: Company[];
    appointments: Appointment[];
}
