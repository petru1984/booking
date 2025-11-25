"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompaniesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const company_entity_1 = require("./company.entity");
const category_entity_1 = require("./category.entity");
const service_entity_1 = require("./service.entity");
const specialist_entity_1 = require("./specialist.entity");
const working_hours_entity_1 = require("./working-hours.entity");
let CompaniesService = class CompaniesService {
    constructor(companiesRepository, categoriesRepository, servicesRepository, specialistsRepository, workingHoursRepository) {
        this.companiesRepository = companiesRepository;
        this.categoriesRepository = categoriesRepository;
        this.servicesRepository = servicesRepository;
        this.specialistsRepository = specialistsRepository;
        this.workingHoursRepository = workingHoursRepository;
    }
    async createCompany(companyData, userId) {
        const company = this.companiesRepository.create({
            name: companyData.name,
            description: companyData.description,
            address: companyData.address,
            phone: companyData.phone,
            userId: userId,
        });
        return await this.companiesRepository.save(company);
    }
    async getUserCompanies(userId) {
        return this.companiesRepository.find({
            where: { userId },
            relations: ['services', 'specialists'],
        });
    }
    async getCompany(id) {
        const company = await this.companiesRepository.findOne({
            where: { id },
            relations: ['services', 'specialists', 'services.category'],
        });
        if (!company) {
            throw new common_1.NotFoundException('Company not found');
        }
        return company;
    }
    async updateCompany(id, companyData, userId) {
        const company = await this.companiesRepository.findOne({
            where: { id, userId },
        });
        if (!company) {
            throw new common_1.ForbiddenException('You can only update your own companies');
        }
        await this.companiesRepository.update(id, companyData);
        return this.getCompany(id);
    }
    async deleteCompany(id, userId) {
        const company = await this.companiesRepository.findOne({
            where: { id, userId },
        });
        if (!company) {
            throw new common_1.ForbiddenException('You can only delete your own companies');
        }
        await this.companiesRepository.delete(id);
    }
    async createCategory(categoryData) {
        const category = this.categoriesRepository.create({
            name: categoryData.name,
            description: categoryData.description,
            isActive: true,
            companyId: categoryData.companyId,
        });
        return await this.categoriesRepository.save(category);
    }
    async getAllCategories() {
        return this.categoriesRepository.findTrees();
    }
    async createService(serviceData, userId) {
        const company = await this.companiesRepository.findOne({
            where: { id: serviceData.companyId, userId },
        });
        if (!company) {
            throw new common_1.ForbiddenException('You can only add services to your own companies');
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
    async getCompanyServices(companyId) {
        return this.servicesRepository.find({
            where: { companyId },
            relations: ['category'],
        });
    }
    async createSpecialist(specialistData, userId) {
        const company = await this.companiesRepository.findOne({
            where: { id: specialistData.companyId, userId },
        });
        if (!company) {
            throw new common_1.ForbiddenException('You can only add specialists to your own companies');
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
    async getCompanySpecialists(companyId) {
        return this.specialistsRepository.find({
            where: { companyId },
            relations: ['workingHours'],
        });
    }
    async setWorkingHours(specialistId, workingHours, userId) {
        const specialist = await this.specialistsRepository.findOne({
            where: { id: specialistId },
            relations: ['company'],
        });
        if (!specialist || specialist.company.userId !== userId) {
            throw new common_1.ForbiddenException('You can only set working hours for your specialists');
        }
        await this.workingHoursRepository.delete({ specialistId });
        const newWorkingHours = workingHours.map(wh => this.workingHoursRepository.create({
            ...wh,
            specialistId,
        }));
        return this.workingHoursRepository.save(newWorkingHours);
    }
};
CompaniesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(company_entity_1.Company)),
    __param(1, (0, typeorm_1.InjectRepository)(category_entity_1.Category)),
    __param(2, (0, typeorm_1.InjectRepository)(service_entity_1.Service)),
    __param(3, (0, typeorm_1.InjectRepository)(specialist_entity_1.Specialist)),
    __param(4, (0, typeorm_1.InjectRepository)(working_hours_entity_1.WorkingHours)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.TreeRepository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], CompaniesService);
exports.CompaniesService = CompaniesService;
//# sourceMappingURL=companies.service.js.map