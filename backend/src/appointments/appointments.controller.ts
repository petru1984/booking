import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AppointmentsService } from './appointments.service';

@Controller('appointments')
@UseGuards(JwtAuthGuard)
export class AppointmentsController {
  constructor(private appointmentsService: AppointmentsService) {}

  @Post()
  async createAppointment(@Body() appointmentData: any, @Request() req) {
    return this.appointmentsService.createAppointment(appointmentData, req.user.userId);
  }

  @Get('my-appointments')
  async getMyAppointments(@Request() req) {
    return this.appointmentsService.getUserAppointments(req.user.userId);
  }

  @Get('provider/appointments')
  async getProviderAppointments(@Request() req) {
    return this.appointmentsService.getProviderAppointments(req.user.userId);
  }

  @Get('available-slots/:specialistId')
  async getAvailableSlots(
    @Param('specialistId') specialistId: number,
    @Query('date') date: string,
  ) {
    return this.appointmentsService.getAvailableSlots(specialistId, date);
  }

  @Put(':id/status')
  async updateAppointmentStatus(
    @Param('id') id: number,
    @Body() statusData: { status: string },
    @Request() req,
  ) {
    return this.appointmentsService.updateAppointmentStatus(id, statusData.status, req.user.userId);
  }

  @Delete(':id')
  async cancelAppointment(@Param('id') id: number, @Request() req) {
    return this.appointmentsService.cancelAppointment(id, req.user.userId);
  }
}