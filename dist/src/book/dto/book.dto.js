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
exports.HistoryBookDto = exports.FilterBookDto = exports.UpdateBookStatusDto = exports.CreateBookDto = void 0;
const class_validator_1 = require("class-validator");
class CreateBookDto {
}
exports.CreateBookDto = CreateBookDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Tanggal mulai wajib diisi.' }),
    (0, class_validator_1.IsDateString)({}, { message: 'Format tanggal tidak valid. Gunakan YYYY-MM-DD.' }),
    __metadata("design:type", String)
], CreateBookDto.prototype, "start_date", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Tanggal selesai wajib diisi.' }),
    (0, class_validator_1.IsDateString)({}, { message: 'Format tanggal tidak valid. Gunakan YYYY-MM-DD.' }),
    __metadata("design:type", String)
], CreateBookDto.prototype, "end_date", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateBookDto.prototype, "note", void 0);
class UpdateBookStatusDto {
}
exports.UpdateBookStatusDto = UpdateBookStatusDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Status wajib diisi.' }),
    (0, class_validator_1.IsEnum)(['accept', 'reject'], { message: 'Status harus "accept" atau "reject".' }),
    __metadata("design:type", String)
], UpdateBookStatusDto.prototype, "status", void 0);
class FilterBookDto {
}
exports.FilterBookDto = FilterBookDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['pending', 'accept', 'reject'], { message: 'Status harus: pending, accept, atau reject.' }),
    __metadata("design:type", String)
], FilterBookDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FilterBookDto.prototype, "tanggal", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FilterBookDto.prototype, "kos_id", void 0);
class HistoryBookDto {
}
exports.HistoryBookDto = HistoryBookDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], HistoryBookDto.prototype, "bulan", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Format tanggal_awal tidak valid.' }),
    __metadata("design:type", String)
], HistoryBookDto.prototype, "tanggal_awal", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)({}, { message: 'Format tanggal_akhir tidak valid.' }),
    __metadata("design:type", String)
], HistoryBookDto.prototype, "tanggal_akhir", void 0);
//# sourceMappingURL=book.dto.js.map