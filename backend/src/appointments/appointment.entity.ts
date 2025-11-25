import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToOne } from 'typeorm';
import { User } from '../users/user.entity';
import { Specialist } from '../companies/specialist.entity';
import { Service } from '../companies/service.entity';
import { Payment } from '../payments/payment.entity';

export enum AppointmentStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

@Entity('appointments')
export class Appointment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'appointment_date', type: 'date' })
  appointmentDate: Date;

  @Column({ name: 'start_time', type: 'time' })
  startTime: string;

  @Column({ name: 'end_time', type: 'time' })
  endTime: string;

  @Column({
    type: 'enum',
    enum: AppointmentStatus,
    default: AppointmentStatus.PENDING
  })
  status: AppointmentStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => User, user => user.appointments)
  client: User;

  @Column({ name: 'client_id' })
  clientId: number;

  @ManyToOne(() => Specialist, specialist => specialist.appointments)
  specialist: Specialist;

  @Column({ name: 'specialist_id' })
  specialistId: number;

  @ManyToOne(() => Service, service => service.appointments)
  service: Service;

  @Column({ name: 'service_id' })
  serviceId: number;

  @OneToOne(() => Payment, payment => payment.appointment)
  payment: Payment;
}