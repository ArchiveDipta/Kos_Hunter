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
exports.ChangePasswordDto = exports.UpdateProfileDto = exports.LoginDto = exports.RegisterOwnerDto = exports.RegisterSocietyDto = void 0;
const class_validator_1 = require("class-validator");
class RegisterSocietyDto {
}
exports.RegisterSocietyDto = RegisterSocietyDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama wajib diisi.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RegisterSocietyDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email wajib diisi.' }),
    __metadata("design:type", String)
], RegisterSocietyDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Password wajib diisi.' }),
    (0, class_validator_1.MinLength)(6, { message: 'Password minimal 6 karakter.' }),
    __metadata("design:type", String)
], RegisterSocietyDto.prototype, "password", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RegisterSocietyDto.prototype, "phone", void 0);
class RegisterOwnerDto extends RegisterSocietyDto {
}
exports.RegisterOwnerDto = RegisterOwnerDto;
class LoginDto {
}
exports.LoginDto = LoginDto;
__decorate([
    (0, class_validator_1.IsEmail)({}, { message: 'Format email tidak valid.' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Email wajib diisi.' }),
    __metadata("design:type", String)
], LoginDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Password wajib diisi.' }),
    __metadata("design:type", String)
], LoginDto.prototype, "password", void 0);
class UpdateProfileDto {
}
exports.UpdateProfileDto = UpdateProfileDto;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama tidak boleh kosong jika diisi.' }),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateProfileDto.prototype, "phone", void 0);
class ChangePasswordDto {
}
exports.ChangePasswordDto = ChangePasswordDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Password lama wajib diisi.' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "old_password", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Password baru wajib diisi.' }),
    (0, class_validator_1.MinLength)(6, { message: 'Password baru minimal 6 karakter.' }),
    __metadata("design:type", String)
], ChangePasswordDto.prototype, "new_password", void 0);
//# sourceMappingURL=auth.dto.js.map