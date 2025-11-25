import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Company } from './company.entity';
import { User } from '../users/user.entity';
import { WorkingHours } from './working-hours.entity';
import { Appointment } from '../appointments/appointment.entity';

@Entity('specialists')
export class Specialist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true })
  specialization: string;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Company, company => company.specialists)
  company: Company;

  @Column({ name: 'company_id' })
  companyId: number;

  @ManyToOne(() => User, user => user.companies)
  user: User;

  @Column({ name: 'user_id' })
  userId: number;

  @OneToMany(() => WorkingHours, workingHours => workingHours.specialist)
  workingHours: WorkingHours[];

  @OneToMany(() => Appointment, appointment => appointment.specialist)
  appointments: Appointment[];
}