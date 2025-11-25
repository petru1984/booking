import { Repository, TreeRepository } from 'typeorm';
import { Company } from './company.entity';
import { Category } from './category.entity';
import { Service } from './service.entity';
import { Specialist } from './specialist.entity';
import { WorkingHours } from './working-hours.entity';
export declare class CompaniesService {
    private companiesRepository;
    private categoriesRepository;
    private servicesRepository;
    private specialistsRepository;
    private workingHoursRepository;
    constructor(companiesRepository: Repository<Company>, categoriesRepository: TreeRepository<Category>, servicesRepository: Repository<Service>, specialistsRepository: Repository<Specialist>, workingHoursRepository: Repository<WorkingHours>);
    createCompany(companyData: any, userId: number): Promise<Company>;
    getUserCompanies(userId: number): Promise<Company[]>;
    getCompany(id: number): Promise<Company>;
    updateCompany(id: number, companyData: any, userId: number): Promise<Company>;
    deleteCompany(id: number, userId: number): Promise<void>;
    createCategory(categoryData: any): Promise<Category[]>;
    getAllCategories(): Promise<Category[]>;
    createService(serviceData: any, userId: number): Promise<Service>;
    getCompanyServices(companyId: number): Promise<Service[]>;
    createSpecialist(specialistData: any, userId: number): Promise<Specialist>;
    getCompanySpecialists(companyId: number): Promise<Specialist[]>;
    setWorkingHours(specialistId: number, workingHours: any[], userId: number): Promise<WorkingHours[]>;
}
