// create-appointment.dto.ts
export interface CreateAppointmentDto {
  specialistId: number;
  serviceId: number;
  appointmentDate: string; // format: 'YYYY-MM-DD'
  startTime: string;       // format: 'HH:mm'
}
