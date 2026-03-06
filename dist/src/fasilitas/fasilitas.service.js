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
exports.FasilitasService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FasilitasService = class FasilitasService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findByKos(kosId) {
        const data = await this.prisma.kosFasility.findMany({ where: { kos_id: kosId }, orderBy: { id: 'asc' } });
        return { data };
    }
    async add(kosId, ownerId, dto) {
        const kos = await this.prisma.kos.findFirst({ where: { id: kosId, user_id: ownerId } });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');
        const list = Array.isArray(dto.fasility) ? dto.fasility : [dto.fasility];
        await this.prisma.kosFasility.createMany({ data: list.map((f) => ({ kos_id: kosId, fasility: f })) });
        return { message: 'Fasilitas berhasil ditambahkan!' };
    }
    async update(id, ownerId, dto) {
        const existing = await this.prisma.kosFasility.findFirst({ where: { id, kos: { user_id: ownerId } } });
        if (!existing)
            throw new common_1.NotFoundException('Fasilitas tidak ditemukan atau bukan milik Anda.');
        const updated = await this.prisma.kosFasility.update({ where: { id }, data: { fasility: dto.fasility } });
        return { message: 'Fasilitas berhasil diupdate!', data: updated };
    }
    async remove(id, ownerId) {
        const existing = await this.prisma.kosFasility.findFirst({ where: { id, kos: { user_id: ownerId } } });
        if (!existing)
            throw new common_1.NotFoundException('Fasilitas tidak ditemukan atau bukan milik Anda.');
        await this.prisma.kosFasility.delete({ where: { id } });
        return { message: 'Fasilitas berhasil dihapus!' };
    }
    async replace(kosId, ownerId, dto) {
        const kos = await this.prisma.kos.findFirst({ where: { id: kosId, user_id: ownerId } });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');
        await this.prisma.$transaction([
            this.prisma.kosFasility.deleteMany({ where: { kos_id: kosId } }),
            this.prisma.kosFasility.createMany({ data: dto.fasilities.map((f) => ({ kos_id: kosId, fasility: f })) }),
        ]);
        return { message: 'Fasilitas berhasil diperbarui!' };
    }
};
exports.FasilitasService = FasilitasService;
exports.FasilitasService = FasilitasService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FasilitasService);
//# sourceMappingURL=fasilitas.service.js.map