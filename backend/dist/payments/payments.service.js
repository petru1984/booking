"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const payment_entity_1 = require("./payment.entity");
const appointment_entity_1 = require("../appointments/appointment.entity");
let PaymentsService = class PaymentsService {
    constructor(paymentsRepository, appointmentsRepository) {
        this.paymentsRepository = paymentsRepository;
        this.appointmentsRepository = appointmentsRepository;
    }
    async processPayment(appointmentId, userId) {
        const appointment = await this.appointmentsRepository.findOne({
            where: { id: appointmentId, clientId: userId },
            relations: ['service'],
        });
        if (!appointment) {
            throw new common_1.NotFoundException('Appointment not found');
        }
        let payment = await this.paymentsRepository.findOne({
            where: { appointmentId },
        });
        if (!payment) {
            payment = this.paymentsRepository.create({
                appointmentId,
                amount: 10.00,
                currency: 'MDL',
                paymentMethod: 'moldova_bank',
                paymentStatus: payment_entity_1.PaymentStatus.PENDING,
            });
            await this.paymentsRepository.save(payment);
        }
        const paymentUrl = await this.createBankPaymentSession(payment);
        return { paymentUrl };
    }
    async handleBankWebhook(webhookData) {
        const { transactionId, status, paymentId } = webhookData;
        const payment = await this.paymentsRepository.findOne({
            where: { id: paymentId },
            relations: ['appointment'],
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        if (status === 'success') {
            payment.paymentStatus = payment_entity_1.PaymentStatus.COMPLETED;
            payment.transactionId = transactionId;
            payment.paymentDate = new Date();
            if (payment.appointment) {
                payment.appointment.status = appointment_entity_1.AppointmentStatus.CONFIRMED;
                await this.appointmentsRepository.save(payment.appointment);
            }
        }
        else {
            payment.paymentStatus = payment_entity_1.PaymentStatus.FAILED;
        }
        await this.paymentsRepository.save(payment);
    }
    async getPaymentStatus(paymentId) {
        const payment = await this.paymentsRepository.findOne({
            where: { id: paymentId },
            relations: ['appointment'],
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment not found');
        }
        return payment;
    }
    async createBankPaymentSession(payment) {
        const baseUrl = process.env.APP_URL || 'http://localhost:3000';
        const successUrl = `${baseUrl}/payment/success?paymentId=${payment.id}`;
        const cancelUrl = `${baseUrl}/payment/cancel?paymentId=${payment.id}`;
        const bankPaymentUrl = `https://bank-api-moldova.example.com/payment?amount=${payment.amount}&currency=${payment.currency}&successUrl=${encodeURIComponent(successUrl)}&cancelUrl=${encodeURIComponent(cancelUrl)}`;
        return bankPaymentUrl;
    }
};
PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(payment_entity_1.Payment)),
    __param(1, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PaymentsService);
exports.PaymentsService = PaymentsService;
//# sourceMappingURL=payments.service.js.map