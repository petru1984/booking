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
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorkingHours = void 0;
const typeorm_1 = require("typeorm");
const specialist_entity_1 = require("./specialist.entity");
let WorkingHours = class WorkingHours {
};
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], WorkingHours.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'day_of_week' }),
    __metadata("design:type", Number)
], WorkingHours.prototype, "dayOfWeek", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'start_time', type: 'time' }),
    __metadata("design:type", String)
], WorkingHours.prototype, "startTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'end_time', type: 'time' }),
    __metadata("design:type", String)
], WorkingHours.prototype, "endTime", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], WorkingHours.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => specialist_entity_1.Specialist, specialist => specialist.workingHours),
    __metadata("design:type", specialist_entity_1.Specialist)
], WorkingHours.prototype, "specialist", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'specialist_id' }),
    __metadata("design:type", Number)
], WorkingHours.prototype, "specialistId", void 0);
WorkingHours = __decorate([
    (0, typeorm_1.Entity)('working_hours')
], WorkingHours);
exports.WorkingHours = WorkingHours;
//# sourceMappingURL=working-hours.entity.js.map