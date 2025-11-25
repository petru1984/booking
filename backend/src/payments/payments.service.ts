import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment, PaymentStatus } from './payment.entity';
import { Appointment, AppointmentStatus } from '../appointments/appointment.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private paymentsRepository: Repository<Payment>,
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
  ) {}

  async processPayment(appointmentId: number, userId: number): Promise<{ paymentUrl: string }> {
    const appointment = await this.appointmentsRepository.findOne({
      where: { id: appointmentId, clientId: userId },
      relations: ['service'],
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    // Check if payment already exists
    let payment = await this.paymentsRepository.findOne({
      where: { appointmentId },
    });

    if (!payment) {
      payment = this.paymentsRepository.create({
        appointmentId,
        amount: 10.00, // Fixed fee of 10 MDL
        currency: 'MDL',
        paymentMethod: 'moldova_bank',
        paymentStatus: PaymentStatus.PENDING,
      });
      await this.paymentsRepository.save(payment);
    }

    // Simulate Moldova Bank API integration
    const paymentUrl = await this.createBankPaymentSession(payment);

    return { paymentUrl };
  }

  async handleBankWebhook(webhookData: any): Promise<void> {
    const { transactionId, status, paymentId } = webhookData;

    const payment = await this.paymentsRepository.findOne({
      where: { id: paymentId },
      relations: ['appointment'],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    if (status === 'success') {
      payment.paymentStatus = PaymentStatus.COMPLETED;
      payment.transactionId = transactionId;
      payment.paymentDate = new Date();

      // Update appointment status
      if (payment.appointment) {
        payment.appointment.status = AppointmentStatus.CONFIRMED;
        await this.appointmentsRepository.save(payment.appointment);
      }
    } else {
      payment.paymentStatus = PaymentStatus.FAILED;
    }

    await this.paymentsRepository.save(payment);
  }

  async getPaymentStatus(paymentId: number): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: { id: paymentId },
      relations: ['appointment'],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }

  private async createBankPaymentSession(payment: Payment): Promise<string> {
    // Simulate Moldova Bank API call
    // In production, integrate with real bank API like:
    // - Moldova-Agroindbank
    // - Victoriabank
    // - Maib
    
    const baseUrl = process.env.APP_URL || 'http://localhost:3000';
    const successUrl = `${baseUrl}/payment/success?paymentId=${payment.id}`;
    const cancelUrl = `${baseUrl}/payment/cancel?paymentId=${payment.id}`;

    // This would be the real bank payment URL
    const bankPaymentUrl = `https://bank-api-moldova.example.com/payment?amount=${payment.amount}&currency=${payment.currency}&successUrl=${encodeURIComponent(successUrl)}&cancelUrl=${encodeURIComponent(cancelUrl)}`;

    return bankPaymentUrl;
  }
}