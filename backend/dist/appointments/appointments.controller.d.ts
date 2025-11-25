import { AppointmentsService } from './appointments.service';
export declare class AppointmentsController {
    private appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    createAppointment(appointmentData: any, req: any): Promise<import("./appointment.entity").Appointment>;
    getMyAppointments(req: any): Promise<import("./appointment.entity").Appointment[]>;
    getProviderAppointments(req: any): Promise<import("./appointment.entity").Appointment[]>;
    getAvailableSlots(specialistId: number, date: string): Promise<string[]>;
    updateAppointmentStatus(id: number, statusData: {
        status: string;
    }, req: any): Promise<import("./appointment.entity").Appointment>;
    cancelAppointment(id: number, req: any): Promise<void>;
}
