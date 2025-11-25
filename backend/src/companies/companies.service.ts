import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, TreeRepository } from 'typeorm';
import { Company } from './company.entity';
import { Category } from './category.entity';
import { Service } from './service.entity';
import { Specialist } from './specialist.entity';
import { WorkingHours } from './working-hours.entity';

@Injectable()
export class CompaniesService {
  constructor(
    @InjectRepository(Company)
    private companiesRepository: Repository<Company>,
    @InjectRepository(Category)
    private categoriesRepository: TreeRepository<Category>,
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
    @InjectRepository(Specialist)
    private specialistsRepository: Repository<Specialist>,
    @InjectRepository(WorkingHours)
    private workingHoursRepository: Repository<WorkingHours>,
  ) {}

  async createCompany(companyData: any, userId: number): Promise<Company> {
      const company = this.companiesRepository.create({
        name: companyData.name,
        description: companyData.description,
        address: companyData.address,
        phone: companyData.phone,
        userId: userId,
        // orice alte câmpuri din Company
      });
    return await this.companiesRepository.save(company);
  }

  async getUserCompanies(userId: number): Promise<Company[]> {
    return this.companiesRepository.find({
      where: { userId },
      relations: ['services', 'specialists'],
    });
  }

  async getCompany(id: number): Promise<Company> {
    const company = await this.companiesRepository.findOne({
      where: { id },
      relations: ['services', 'specialists', 'services.category'],
    });
    if (!company) {
      throw new NotFoundException('Company not found');
    }
    return company;
  }

  async updateCompany(id: number, companyData: any, userId: number): Promise<Company> {
    const company = await this.companiesRepository.findOne({
      where: { id, userId },
    });
    if (!company) {
      throw new ForbiddenException('You can only update your own companies');
    }
    await this.companiesRepository.update(id, companyData);
    return this.getCompany(id);
  }

  async deleteCompany(id: number, userId: number): Promise<void> {
    const company = await this.companiesRepository.findOne({
      where: { id, userId },
    });
    if (!company) {
      throw new ForbiddenException('You can only delete your own companies');
    }
    await this.companiesRepository.delete(id);
  }

  // Categories methods
  async createCategory(categoryData: any): Promise<Category[]> {
    const category = this.categoriesRepository.create({
          name: categoryData.name,
          description: categoryData.description,
          isActive: true,
          companyId: categoryData.companyId,
        });
    return await this.categoriesRepository.save(category);
  }

  async getAllCategories(): Promise<Category[]> {
    return this.categoriesRepository.findTrees();
  }

  // Services methods
  async createService(serviceData: any, userId: number): Promise<Service> {
    // Verify user owns the company
    const company = await this.companiesRepository.findOne({
      where: { id: serviceData.companyId, userId },
    });
    if (!company) {
      throw new ForbiddenException('You can only add services to your own companies');
    }

    const service = this.servicesRepository.create({
          name: serviceData.name,
          description: serviceData.description,
          price: serviceData.price,
          durationMinutes: serviceData.durationMinutes,
          companyId: serviceData.companyId,
          isActive: true
        });
    return await this.servicesRepository.save(service);
  }

  async getCompanyServices(companyId: number): Promise<Service[]> {
    return this.servicesRepository.find({
      where: { companyId },
      relations: ['category'],
    });
  }

  // Specialists methods
  async createSpecialist(specialistData: any, userId: number): Promise<Specialist> {
    const company = await this.companiesRepository.findOne({
      where: { id: specialistData.companyId, userId },
    });
    if (!company) {
      throw new ForbiddenException('You can only add specialists to your own companies');
    }

      const specialist = this.specialistsRepository.create({
        firstName: specialistData.firstName,
        lastName: specialistData.lastName,
        email: specialistData.email,
        phone: specialistData.phone,
        companyId: specialistData.companyId,
        isActive: true,
      });

      return await this.specialistsRepository.save(specialist);
  }

  async getCompanySpecialists(companyId: number): Promise<Specialist[]> {
    return this.specialistsRepository.find({
      where: { companyId },
      relations: ['workingHours'],
    });
  }

  // Working Hours methods
  async setWorkingHours(specialistId: number, workingHours: any[], userId: number): Promise<WorkingHours[]> {
    const specialist = await this.specialistsRepository.findOne({
      where: { id: specialistId },
      relations: ['company'],
    });
    if (!specialist || specialist.company.userId !== userId) {
      throw new ForbiddenException('You can only set working hours for your specialists');
    }

    // Delete existing working hours
    await this.workingHoursRepository.delete({ specialistId });

    // Create new working hours
    const newWorkingHours = workingHours.map(wh =>
      this.workingHoursRepository.create({
        ...wh,
        specialistId,
      }),
    );

    return this.workingHoursRepository.save(newWorkingHours);
  }
}