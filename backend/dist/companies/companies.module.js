"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompaniesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const companies_service_1 = require("./companies.service");
const companies_controller_1 = require("./companies.controller");
const company_entity_1 = require("./company.entity");
const category_entity_1 = require("./category.entity");
const service_entity_1 = require("./service.entity");
const specialist_entity_1 = require("./specialist.entity");
const working_hours_entity_1 = require("./working-hours.entity");
let CompaniesModule = class CompaniesModule {
};
CompaniesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([company_entity_1.Company, category_entity_1.Category, service_entity_1.Service, specialist_entity_1.Specialist, working_hours_entity_1.WorkingHours]),
        ],
        providers: [companies_service_1.CompaniesService],
        controllers: [companies_controller_1.CompaniesController],
        exports: [companies_service_1.CompaniesService],
    })
], CompaniesModule);
exports.CompaniesModule = CompaniesModule;
//# sourceMappingURL=companies.module.js.map