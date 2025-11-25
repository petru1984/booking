import { Controller, Post, Body, Param, UseGuards, Request, Get } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PaymentsService } from './payments.service';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post(':appointmentId/process')
  async processPayment(
    @Param('appointmentId') appointmentId: number,
    @Request() req,
  ) {
    return this.paymentsService.processPayment(appointmentId, req.user.userId);
  }

  @Get(':id/status')
  async getPaymentStatus(@Param('id') id: number) {
    return this.paymentsService.getPaymentStatus(id);
  }

  @Post('moldova-bank/webhook')
  async handleBankWebhook(@Body() webhookData: any) {
    return this.paymentsService.handleBankWebhook(webhookData);
  }
}