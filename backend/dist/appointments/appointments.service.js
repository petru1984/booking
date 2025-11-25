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
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const appointment_entity_1 = require("./appointment.entity");
const specialist_entity_1 = require("../companies/specialist.entity");
const working_hours_entity_1 = require("../companies/working-hours.entity");
const service_entity_1 = require("../companies/service.entity");
let AppointmentsService = class AppointmentsService {
    constructor(appointmentsRepository, specialistsRepository, workingHoursRepository, servicesRepository) {
        this.appointmentsRepository = appointmentsRepository;
        this.specialistsRepository = specialistsRepository;
        this.workingHoursRepository = workingHoursRepository;
        this.servicesRepository = servicesRepository;
    }
    async createAppointment(appointmentData, userId) {
        const { specialistId, serviceId, appointmentDate, startTime } = appointmentData;
        const service = await this.servicesRepository.findOne({ where: { id: serviceId } });
        if (!service) {
            throw new common_1.NotFoundException('Service not found');
        }
        const start = new Date(`${appointmentDate}T${startTime}`);
        const end = new Date(start.getTime() + service.durationMinutes * 60000);
        const endTime = end.toTimeString().split(' ')[0];
        const isAvailable = await this.isTimeSlotAvailable(specialistId, appointmentDate, startTime, endTime);
        if (!isAvailable) {
            throw new common_1.BadRequestException('Time slot is not available');
        }
        const appointment = this.appointmentsRepository.create({
            clientId: userId,
            specialistId,
            serviceId,
            appointmentDate,
            startTime,
            endTime,
            status: appointment_entity_1.AppointmentStatus.PENDING,
        });
        return this.appointmentsRepository.save(appointment);
    }
    async getUserAppointments(userId) {
        return this.appointmentsRepository.find({
            where: { clientId: userId },
            relations: ['specialist', 'service', 'service.company', 'payment'],
            order: { appointmentDate: 'DESC', startTime: 'DESC' },
        });
    }
    async getProviderAppointments(userId) {
        const appointments = await this.appointmentsRepository
            .createQueryBuilder('appointment')
            .leftJoinAndSelect('appointment.specialist', 'specialist')
            .leftJoinAndSelect('appointment.service', 'service')
            .leftJoinAndSelect('appointment.client', 'client')
            .leftJoinAndSelect('appointment.payment', 'payment')
            .leftJoin('specialist.company', 'company')
            .where('company.userId = :userId', { userId })
            .orderBy('appointment.appointmentDate', 'DESC')
            .addOrderBy('appointment.startTime', 'DESC')
            .getMany();
        return appointments;
    }
    async getAvailableSlots(specialistId, date) {
        const specialist = await this.specialistsRepository.findOne({
            where: { id: specialistId },
            relations: ['workingHours'],
        });
        if (!specialist) {
            throw new common_1.NotFoundException('Specialist not found');
        }
        const appointmentDate = new Date(date);
        const dayOfWeek = appointmentDate.getDay();
        const workingHours = specialist.workingHours.find(wh => wh.dayOfWeek === dayOfWeek);
        if (!workingHours || !workingHours.isActive) {
            return [];
        }
        const existingAppointments = await this.appointmentsRepository.find({
            where: {
                specialistId,
                appointmentDate: date,
                status: (0, typeorm_2.In)([appointment_entity_1.AppointmentStatus.PENDING, appointment_entity_1.AppointmentStatus.CONFIRMED]),
            },
        });
        const slots = this.generateTimeSlots(workingHours.startTime, workingHours.endTime, 30);
        const bookedSlots = existingAppointments.map(apt => apt.startTime);
        return slots.filter(slot => !bookedSlots.includes(slot));
    }
    async updateAppointmentStatus(id, status, userId) {
        const appointment = await this.appointmentsRepository.findOne({
            where: { id },
            relations: ['specialist', 'specialist.company'],
        });
        if (!appointment) {
            throw new common_1.NotFoundException('Appointment not found');
        }
        if (appointment.specialist.company.userId !== userId) {
            throw new common_1.ForbiddenException('You can only update appointments for your specialists');
        }
        appointment.status = status;
        return this.appointmentsRepository.save(appointment);
    }
    async cancelAppointment(id, userId) {
        const appointment = await this.appointmentsRepository.findOne({
            where: { id, clientId: userId },
        });
        if (!appointment) {
            throw new common_1.ForbiddenException('You can only cancel your own appointments');
        }
        appointment.status = appointment_entity_1.AppointmentStatus.CANCELLED;
        await this.appointmentsRepository.save(appointment);
    }
    async isTimeSlotAvailable(specialistId, date, startTime, endTime) {
        const conflictingAppointment = await this.appointmentsRepository.findOne({
            where: {
                specialistId,
                appointmentDate: date,
                status: (0, typeorm_2.In)([appointment_entity_1.AppointmentStatus.PENDING, appointment_entity_1.AppointmentStatus.CONFIRMED]),
                startTime: (0, typeorm_2.LessThan)(endTime),
                endTime: (0, typeorm_2.MoreThan)(startTime),
            },
        });
        return !conflictingAppointment;
    }
    generateTimeSlots(startTime, endTime, intervalMinutes) {
        const slots = [];
        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);
        let current = new Date(start);
        while (current < end) {
            slots.push(current.toTimeString().split(' ')[0].substring(0, 5));
            current = new Date(current.getTime() + intervalMinutes * 60000);
        }
        return slots;
    }
};
AppointmentsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(appointment_entity_1.Appointment)),
    __param(1, (0, typeorm_1.InjectRepository)(specialist_entity_1.Specialist)),
    __param(2, (0, typeorm_1.InjectRepository)(working_hours_entity_1.WorkingHours)),
    __param(3, (0, typeorm_1.InjectRepository)(service_entity_1.Service)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], AppointmentsService);
exports.AppointmentsService = AppointmentsService;
//# sourceMappingURL=appointments.service.js.map