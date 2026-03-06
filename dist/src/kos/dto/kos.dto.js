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
exports.FilterKosDto = exports.UpdateKosDto = exports.CreateKosDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CreateKosDto {
}
exports.CreateKosDto = CreateKosDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama kos wajib diisi.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKosDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Alamat wajib diisi.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKosDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Harga per bulan wajib diisi.' }),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)({}, { message: 'Harga harus berupa angka.' }),
    (0, class_validator_1.Min)(1, { message: 'Harga minimal 1.' }),
    __metadata("design:type", Number)
], CreateKosDto.prototype, "price_per_month", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Gender wajib diisi.' }),
    (0, class_validator_1.IsEnum)(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' }),
    __metadata("design:type", String)
], CreateKosDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateKosDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateKosDto.prototype, "fasilities", void 0);
class UpdateKosDto {
}
exports.UpdateKosDto = UpdateKosDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama tidak boleh kosong.' }),
    __metadata("design:type", String)
], UpdateKosDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateKosDto.prototype, "address", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => parseFloat(value)),
    (0, class_validator_1.IsNumber)({}, { message: 'Harga harus berupa angka.' }),
    __metadata("design:type", Number)
], UpdateKosDto.prototype, "price_per_month", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' }),
    __metadata("design:type", String)
], UpdateKosDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateKosDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => value === 'true' || value === true),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdateKosDto.prototype, "is_available", void 0);
class FilterKosDto {
}
exports.FilterKosDto = FilterKosDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' }),
    __metadata("design:type", String)
], FilterKosDto.prototype, "gender", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FilterKosDto.prototype, "search", void 0);
//# sourceMappingURL=kos.dto.js.map