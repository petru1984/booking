import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompaniesService } from './companies.service';
import { CompaniesController } from './companies.controller';
import { Company } from './company.entity';
import { Category } from './category.entity';
import { Service } from './service.entity';
import { Specialist } from './specialist.entity';
import { WorkingHours } from './working-hours.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Company, Category, Service, Specialist, WorkingHours]),
  ],
  providers: [CompaniesService],
  controllers: [CompaniesController],
  exports: [CompaniesService],
})
export class CompaniesModule {}