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
exports.ReplaceFasilitasDto = exports.UpdateFasilitasDto = exports.AddFasilitasDto = void 0;
const class_validator_1 = require("class-validator");
class AddFasilitasDto {
}
exports.AddFasilitasDto = AddFasilitasDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama fasilitas wajib diisi.' }),
    __metadata("design:type", Object)
], AddFasilitasDto.prototype, "fasility", void 0);
class UpdateFasilitasDto {
}
exports.UpdateFasilitasDto = UpdateFasilitasDto;
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Nama fasilitas wajib diisi.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateFasilitasDto.prototype, "fasility", void 0);
class ReplaceFasilitasDto {
}
exports.ReplaceFasilitasDto = ReplaceFasilitasDto;
__decorate([
    (0, class_validator_1.IsArray)({ message: 'Fasilities harus berupa array.' }),
    (0, class_validator_1.IsString)({ each: true, message: 'Setiap fasilitas harus berupa string.' }),
    __metadata("design:type", Array)
], ReplaceFasilitasDto.prototype, "fasilities", void 0);
//# sourceMappingURL=fasilitas.dto.js.map