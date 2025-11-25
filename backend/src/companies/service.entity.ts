import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { Company } from './company.entity';
import { Category } from './category.entity';
import { Appointment } from '../appointments/appointment.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'duration_minutes', default: 30 })
  durationMinutes: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  price: number;

  @Column({ default: true })
  isActive: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  // Relations
  @ManyToOne(() => Company, company => company.services)
  company: Company;

  @Column({ name: 'company_id' })
  companyId: number;

  @ManyToOne(() => Category, category => category.services)
  category: Category;

  @Column({ name: 'category_id' })
  categoryId: number;

  @OneToMany(() => Appointment, appointment => appointment.service)
  appointments: Appointment[];
}