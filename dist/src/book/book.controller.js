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
exports.BookController = void 0;
const common_1 = require("@nestjs/common");
const book_service_1 = require("./book.service");
const book_dto_1 = require("./dto/book.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const get_user_decorator_1 = require("../auth/decorators/get-user.decorator");
let BookController = class BookController {
    constructor(bookService) {
        this.bookService = bookService;
    }
    findOwnerBookings(ownerId, dto) {
        return this.bookService.findOwnerBookings(ownerId, dto);
    }
    getHistory(ownerId, dto) {
        return this.bookService.getHistory(ownerId, dto);
    }
    findMyBookings(userId) {
        return this.bookService.findMyBookings(userId);
    }
    findOne(bookId, userId) {
        return this.bookService.findOne(bookId, userId);
    }
    create(kosId, userId, dto) {
        return this.bookService.create(kosId, userId, dto);
    }
    cancel(bookId, userId) {
        return this.bookService.cancel(bookId, userId);
    }
    updateStatus(bookId, ownerId, dto) {
        return this.bookService.updateStatus(bookId, ownerId, dto);
    }
};
exports.BookController = BookController;
__decorate([
    (0, common_1.Get)('owner/all'),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, book_dto_1.FilterBookDto]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "findOwnerBookings", null);
__decorate([
    (0, common_1.Get)('owner/history'),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __param(1, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, book_dto_1.HistoryBookDto]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "getHistory", null);
__decorate([
    (0, common_1.Get)('my/bookings'),
    (0, roles_decorator_1.Roles)('society'),
    __param(0, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "findMyBookings", null);
__decorate([
    (0, common_1.Get)('detail/:bookId'),
    (0, roles_decorator_1.Roles)('society'),
    __param(0, (0, common_1.Param)('bookId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(':kosId'),
    (0, roles_decorator_1.Roles)('society'),
    __param(0, (0, common_1.Param)('kosId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, book_dto_1.CreateBookDto]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':bookId/cancel'),
    (0, roles_decorator_1.Roles)('society'),
    __param(0, (0, common_1.Param)('bookId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "cancel", null);
__decorate([
    (0, common_1.Put)(':bookId/status'),
    (0, roles_decorator_1.Roles)('owner'),
    __param(0, (0, common_1.Param)('bookId', common_1.ParseIntPipe)),
    __param(1, (0, get_user_decorator_1.GetUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, book_dto_1.UpdateBookStatusDto]),
    __metadata("design:returntype", void 0)
], BookController.prototype, "updateStatus", null);
exports.BookController = BookController = __decorate([
    (0, common_1.Controller)('api/books'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [book_service_1.BookService])
], BookController);
//# sourceMappingURL=book.controller.js.map