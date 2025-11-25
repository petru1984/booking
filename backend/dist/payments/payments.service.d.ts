import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { Appointment } from '../appointments/appointment.entity';
export declare class PaymentsService {
    private paymentsRepository;
    private appointmentsRepository;
    constructor(paymentsRepository: Repository<Payment>, appointmentsRepository: Repository<Appointment>);
    processPayment(appointmentId: number, userId: number): Promise<{
        paymentUrl: string;
    }>;
    handleBankWebhook(webhookData: any): Promise<void>;
    getPaymentStatus(paymentId: number): Promise<Payment>;
    private createBankPaymentSession;
}
