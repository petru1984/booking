import { User } from '../users/user.entity';
import { Specialist } from '../companies/specialist.entity';
import { Service } from '../companies/service.entity';
import { Payment } from '../payments/payment.entity';
export declare enum AppointmentStatus {
    PENDING = "pending",
    CONFIRMED = "confirmed",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}
export declare class Appointment {
    id: number;
    appointmentDate: Date;
    startTime: string;
    endTime: string;
    status: AppointmentStatus;
    notes: string;
    createdAt: Date;
    client: User;
    clientId: number;
    specialist: Specialist;
    specialistId: number;
    service: Service;
    serviceId: number;
    payment: Payment;
}
