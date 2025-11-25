import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsService } from './appointments.service';
import { AppointmentsController } from './appointments.controller';
import { Appointment } from './appointment.entity';
import { Specialist } from '../companies/specialist.entity';
import { WorkingHours } from '../companies/working-hours.entity';
import { Service } from '../companies/service.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Appointment, Specialist, WorkingHours, Service]),
  ],
  providers: [AppointmentsService],
  controllers: [AppointmentsController],
  exports: [AppointmentsService],
})
export class AppointmentsModule {}