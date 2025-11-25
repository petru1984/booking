import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { Specialist } from '../companies/specialist.entity';
import { WorkingHours } from '../companies/working-hours.entity';
import { Service } from '../companies/service.entity';
export declare class AppointmentsService {
    private appointmentsRepository;
    private specialistsRepository;
    private workingHoursRepository;
    private servicesRepository;
    constructor(appointmentsRepository: Repository<Appointment>, specialistsRepository: Repository<Specialist>, workingHoursRepository: Repository<WorkingHours>, servicesRepository: Repository<Service>);
    createAppointment(appointmentData: any, userId: number): Promise<Appointment>;
    getUserAppointments(userId: number): Promise<Appointment[]>;
    getProviderAppointments(userId: number): Promise<Appointment[]>;
    getAvailableSlots(specialistId: number, date: string): Promise<string[]>;
    updateAppointmentStatus(id: number, status: string, userId: number): Promise<Appointment>;
    cancelAppointment(id: number, userId: number): Promise<void>;
    private isTimeSlotAvailable;
    private generateTimeSlots;
}
