import { Appointment } from '../appointments/appointment.entity';
export declare enum PaymentStatus {
    PENDING = "pending",
    COMPLETED = "completed",
    FAILED = "failed",
    REFUNDED = "refunded"
}
export declare class Payment {
    id: number;
    amount: number;
    currency: string;
    paymentMethod: string;
    paymentStatus: PaymentStatus;
    transactionId: string;
    paymentDate: Date;
    createdAt: Date;
    appointment: Appointment;
    appointmentId: number;
}
