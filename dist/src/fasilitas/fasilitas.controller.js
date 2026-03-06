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
exports.FasilitasController = void 0;
const common_1 = require("@nestjs/common");
const fasilitas_service_1 = require("./fasilitas.service");
const fasilitas_dto_1 = require("./dto/fasilitas.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
let FasilitasController = class FasilitasController {
    constructor(fasilitasService) {
        this.fasilitasService = fasilitasService;
    }
    findByKos(kosId) {
        return this.fasilitasService.findByKos(kosId);
    }
    add(kosId, ownerId, dto) {
        return this.fasilitasService.add(kosId, ownerId, dto);
    }
    replace(kosId, ownerId, dto) {
        return this.fasilitasService.replace(kosId, ownerId, dto);
    }
    update(id, ownerId, dto) {
        return this.fasilitasService.update(id, ownerId, dto);
    }
    remove(id, ownerId) {
        return this.fasilitasService.remove(id, ownerId);
    }
};
exports.FasilitasController = FasilitasController;
__decorate([
    (0, common_1.Get)(':kosId'),
    __param(0, (0, common_1.Param)('kosId', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], FasilitasController.prototype, "findByKos", null);
__decorate([
    (0, common_1.Post)(':kosId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, common_1.Param)('kosId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, fasilitas_dto_1.AddFasilitasDto]),
    __metadata("design:returntype", void 0)
], FasilitasController.prototype, "add", null);
__decorate([
    (0, common_1.Put)('replace/:kosId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, common_1.Param)('kosId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, fasilitas_dto_1.ReplaceFasilitasDto]),
    __metadata("design:returntype", void 0)
], FasilitasController.prototype, "replace", null);
__decorate([
    (0, common_1.Put)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, fasilitas_dto_1.UpdateFasilitasDto]),
    __metadata("design:returntype", void 0)
], FasilitasController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], FasilitasController.prototype, "remove", null);
exports.FasilitasController = FasilitasController = __decorate([
    (0, common_1.Controller)('api/fasilities'),
    __metadata("design:paramtypes", [fasilitas_service_1.FasilitasService])
], FasilitasController);
//# sourceMappingURL=fasilitas.controller.js.map