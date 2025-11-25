import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Specialist } from './specialist.entity';

@Entity('working_hours')
export class WorkingHours {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'day_of_week' })
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  @Column({ name: 'start_time', type: 'time' })
  startTime: string;

  @Column({ name: 'end_time', type: 'time' })
  endTime: string;

  @Column({ default: true })
  isActive: boolean;

  // Relations
  @ManyToOne(() => Specialist, specialist => specialist.workingHours)
  specialist: Specialist;

  @Column({ name: 'specialist_id' })
  specialistId: number;
}