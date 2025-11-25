import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CompaniesService } from './companies.service';

@Controller('companies')
@UseGuards(JwtAuthGuard)
export class CompaniesController {
  constructor(private companiesService: CompaniesService) {}

  @Post()
  async createCompany(@Body() companyData: any, @Request() req) {
    return this.companiesService.createCompany(companyData, req.user.userId);
  }

  @Get('my-companies')
  async getMyCompanies(@Request() req) {
    return this.companiesService.getUserCompanies(req.user.userId);
  }

  @Get(':id')
  async getCompany(@Param('id') id: number) {
    return this.companiesService.getCompany(id);
  }

  @Put(':id')
  async updateCompany(@Param('id') id: number, @Body() companyData: any, @Request() req) {
    return this.companiesService.updateCompany(id, companyData, req.user.userId);
  }

  @Delete(':id')
  async deleteCompany(@Param('id') id: number, @Request() req) {
    return this.companiesService.deleteCompany(id, req.user.userId);
  }

  // Categories
  @Post('categories')
  async createCategory(@Body() categoryData: any) {
    return this.companiesService.createCategory(categoryData);
  }

  @Get('categories/all')
  async getAllCategories() {
    return this.companiesService.getAllCategories();
  }

  // Services
  @Post('services')
  async createService(@Body() serviceData: any, @Request() req) {
    return this.companiesService.createService(serviceData, req.user.userId);
  }

  @Get('services/company/:companyId')
  async getCompanyServices(@Param('companyId') companyId: number) {
    return this.companiesService.getCompanyServices(companyId);
  }

  // Specialists
  @Post('specialists')
  async createSpecialist(@Body() specialistData: any, @Request() req) {
    return this.companiesService.createSpecialist(specialistData, req.user.userId);
  }

  @Get('specialists/company/:companyId')
  async getCompanySpecialists(@Param('companyId') companyId: number) {
    return this.companiesService.getCompanySpecialists(companyId);
  }

  // Working Hours
  @Post('specialists/:specialistId/working-hours')
  async setWorkingHours(
    @Param('specialistId') specialistId: number,
    @Body() workingHours: any[],
    @Request() req,
  ) {
    return this.companiesService.setWorkingHours(specialistId, workingHours, req.user.userId);
  }
}