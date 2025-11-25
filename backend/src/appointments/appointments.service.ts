import { Injectable, ForbiddenException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThan, MoreThan, In } from 'typeorm';
import { Appointment, AppointmentStatus } from './appointment.entity';
import { Specialist } from '../companies/specialist.entity';
import { WorkingHours } from '../companies/working-hours.entity';
import { Service } from '../companies/service.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepository: Repository<Appointment>,
    @InjectRepository(Specialist)
    private specialistsRepository: Repository<Specialist>,
    @InjectRepository(WorkingHours)
    private workingHoursRepository: Repository<WorkingHours>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  async createAppointment(appointmentData: any, userId: number): Promise<Appointment> {
    const { specialistId, serviceId, appointmentDate, startTime } = appointmentData;

    // Get service duration
    const service = await this.servicesRepository.findOne({ where: { id: serviceId } });
    if (!service) {
      throw new NotFoundException('Service not found');
    }

    // Calculate end time
    const start = new Date(`${appointmentDate}T${startTime}`);
    const end = new Date(start.getTime() + service.durationMinutes * 60000);
    const endTime = end.toTimeString().split(' ')[0];

    // Check if slot is available
    const isAvailable = await this.isTimeSlotAvailable(specialistId, appointmentDate, startTime, endTime);
    if (!isAvailable) {
      throw new BadRequestException('Time slot is not available');
    }

    const appointment = this.appointmentsRepository.create({
      clientId: userId,
      specialistId,
      serviceId,
      appointmentDate,
      startTime,
      endTime,
      status: AppointmentStatus.PENDING,
    });

    return this.appointmentsRepository.save(appointment);
  }

  async getUserAppointments(userId: number): Promise<Appointment[]> {
    return this.appointmentsRepository.find({
      where: { clientId: userId },
      relations: ['specialist', 'service', 'service.company', 'payment'],
      order: { appointmentDate: 'DESC', startTime: 'DESC' },
    });
  }

  async getProviderAppointments(userId: number): Promise<Appointment[]> {
    // Get appointments for all companies owned by the user
    const appointments = await this.appointmentsRepository
      .createQueryBuilder('appointment')
      .leftJoinAndSelect('appointment.specialist', 'specialist')
      .leftJoinAndSelect('appointment.service', 'service')
      .leftJoinAndSelect('appointment.client', 'client')
      .leftJoinAndSelect('appointment.payment', 'payment')
      .leftJoin('specialist.company', 'company')
      .where('company.userId = :userId', { userId })
      .orderBy('appointment.appointmentDate', 'DESC')
      .addOrderBy('appointment.startTime', 'DESC')
      .getMany();

    return appointments;
  }

  async getAvailableSlots(specialistId: number, date: string): Promise<string[]> {
    const specialist = await this.specialistsRepository.findOne({
      where: { id: specialistId },
      relations: ['workingHours'],
    });

    if (!specialist) {
      throw new NotFoundException('Specialist not found');
    }

    const appointmentDate = new Date(date);
    const dayOfWeek = appointmentDate.getDay();
    
    // Get working hours for this day
    const workingHours = specialist.workingHours.find(wh => wh.dayOfWeek === dayOfWeek);
    if (!workingHours || !workingHours.isActive) {
      return [];
    }

    // Get existing appointments for this date
    const existingAppointments = await this.appointmentsRepository.find({
      where: {
        specialistId,
        appointmentDate: date as any,
        status: In([AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED]),
      },
    });

    // Generate available slots
    const slots = this.generateTimeSlots(workingHours.startTime, workingHours.endTime, 30);
    const bookedSlots = existingAppointments.map(apt => apt.startTime);

    return slots.filter(slot => !bookedSlots.includes(slot));
  }

  async updateAppointmentStatus(id: number, status: string, userId: number): Promise<Appointment> {
    const appointment = await this.appointmentsRepository.findOne({
      where: { id },
      relations: ['specialist', 'specialist.company'],
    });

    if (!appointment) {
      throw new NotFoundException('Appointment not found');
    }

    if (appointment.specialist.company.userId !== userId) {
      throw new ForbiddenException('You can only update appointments for your specialists');
    }

    appointment.status = status as AppointmentStatus;
    return this.appointmentsRepository.save(appointment);
  }

  async cancelAppointment(id: number, userId: number): Promise<void> {
    const appointment = await this.appointmentsRepository.findOne({
      where: { id, clientId: userId },
    });

    if (!appointment) {
      throw new ForbiddenException('You can only cancel your own appointments');
    }

    appointment.status = AppointmentStatus.CANCELLED;
    await this.appointmentsRepository.save(appointment);
  }

  private async isTimeSlotAvailable(
    specialistId: number,
    date: string,
    startTime: string,
    endTime: string,
  ): Promise<boolean> {
    const conflictingAppointment = await this.appointmentsRepository.findOne({
      where: {
        specialistId,
        appointmentDate: date as any,
        status: In([AppointmentStatus.PENDING, AppointmentStatus.CONFIRMED]),
        startTime: LessThan(endTime),
        endTime: MoreThan(startTime),
      },
    });

    return !conflictingAppointment;
  }

  private generateTimeSlots(startTime: string, endTime: string, intervalMinutes: number): string[] {
    const slots: string[] = [];
    const start = new Date(`2000-01-01T${startTime}`);
    const end = new Date(`2000-01-01T${endTime}`);

    let current = new Date(start);
    while (current < end) {
      slots.push(current.toTimeString().split(' ')[0].substring(0, 5));
      current = new Date(current.getTime() + intervalMinutes * 60000);
    }

    return slots;
  }
}