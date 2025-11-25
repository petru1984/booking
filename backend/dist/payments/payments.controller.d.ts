import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private paymentsService;
    constructor(paymentsService: PaymentsService);
    processPayment(appointmentId: number, req: any): Promise<{
        paymentUrl: string;
    }>;
    getPaymentStatus(id: number): Promise<import("./payment.entity").Payment>;
    handleBankWebhook(webhookData: any): Promise<void>;
}
