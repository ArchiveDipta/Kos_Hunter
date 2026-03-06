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
exports.NotaController = void 0;
const common_1 = require("@nestjs/common");
const nota_service_1 = require("./nota.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
let NotaController = class NotaController {
    constructor(notaService) {
        this.notaService = notaService;
    }
    getNotaData(bookId, userId) {
        return this.notaService.getNotaData(bookId, userId);
    }
    async downloadPdf(bookId, userId, res) {
        return this.notaService.downloadPdf(bookId, userId, res);
    }
};
exports.NotaController = NotaController;
__decorate([
    (0, common_1.Get)(':bookId'),
    __param(0, (0, common_1.Param)('bookId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], NotaController.prototype, "getNotaData", null);
__decorate([
    (0, common_1.Get)(':bookId/pdf'),
    __param(0, (0, common_1.Param)('bookId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, Object]),
    __metadata("design:returntype", Promise)
], NotaController.prototype, "downloadPdf", null);
exports.NotaController = NotaController = __decorate([
    (0, common_1.Controller)('api/nota'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('society'),
    __metadata("design:paramtypes", [nota_service_1.NotaService])
], NotaController);
//# sourceMappingURL=nota.controller.js.map