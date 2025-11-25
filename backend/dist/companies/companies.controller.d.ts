import { CompaniesService } from './companies.service';
export declare class CompaniesController {
    private companiesService;
    constructor(companiesService: CompaniesService);
    createCompany(companyData: any, req: any): Promise<import("./company.entity").Company>;
    getMyCompanies(req: any): Promise<import("./company.entity").Company[]>;
    getCompany(id: number): Promise<import("./company.entity").Company>;
    updateCompany(id: number, companyData: any, req: any): Promise<import("./company.entity").Company>;
    deleteCompany(id: number, req: any): Promise<void>;
    createCategory(categoryData: any): Promise<import("./category.entity").Category[]>;
    getAllCategories(): Promise<import("./category.entity").Category[]>;
    createService(serviceData: any, req: any): Promise<import("./service.entity").Service>;
    getCompanyServices(companyId: number): Promise<import("./service.entity").Service[]>;
    createSpecialist(specialistData: any, req: any): Promise<import("./specialist.entity").Specialist>;
    getCompanySpecialists(companyId: number): Promise<import("./specialist.entity").Specialist[]>;
    setWorkingHours(specialistId: number, workingHours: any[], req: any): Promise<import("./working-hours.entity").WorkingHours[]>;
}
