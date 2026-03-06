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
exports.KosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const fs = require("fs");
const path = require("path");
let KosService = class KosService {
    constructor(prisma) {
        this.prisma = prisma;
        this.BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
        this.imgUrl = (file) => `${this.BASE_URL}/uploads/kos/${file}`;
        this.kosSelect = {
            id: true, name: true, address: true, description: true,
            price_per_month: true, gender: true, is_available: true,
            created_at: true, updated_at: true,
            owner: { select: { id: true, name: true, phone: true, email: true } },
            images: { select: { id: true, file: true } },
            fasilities: { select: { id: true, fasility: true } },
        };
        this.format = (kos) => ({
            ...kos,
            images: kos.images?.map((img) => ({ ...img, url: this.imgUrl(img.file) })),
        });
    }
    async findAll(dto) {
        const where = { is_available: true };
        if (dto.gender)
            where.gender = dto.gender;
        if (dto.search)
            where.OR = [
                { name: { contains: dto.search } },
                { address: { contains: dto.search } },
            ];
        const list = await this.prisma.kos.findMany({ where, select: this.kosSelect, orderBy: { created_at: 'desc' } });
        return { total: list.length, data: list.map(this.format) };
    }
    async findOne(id) {
        const kos = await this.prisma.kos.findUnique({
            where: { id },
            select: {
                ...this.kosSelect,
                reviews: {
                    select: {
                        id: true, comment: true, reply: true, replied_at: true, created_at: true,
                        user: { select: { id: true, name: true, avatar: true } },
                    },
                    orderBy: { created_at: 'desc' },
                },
            },
        });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan.');
        return { data: this.format(kos) };
    }
    async findMyKos(ownerId) {
        const list = await this.prisma.kos.findMany({
            where: { user_id: ownerId },
            select: { ...this.kosSelect, _count: { select: { books: { where: { status: 'pending' } } } } },
            orderBy: { created_at: 'desc' },
        });
        const data = list.map((k) => ({ ...this.format(k), total_pending: k._count.books, _count: undefined }));
        return { total: data.length, data };
    }
    async create(ownerId, dto, files) {
        const fasilitiesRaw = dto.fasilities;
        const fasilitiesList = fasilitiesRaw
            ? (Array.isArray(fasilitiesRaw) ? fasilitiesRaw : fasilitiesRaw.split(',').map((f) => f.trim()))
            : [];
        const kos = await this.prisma.kos.create({
            data: {
                user_id: ownerId,
                name: dto.name,
                address: dto.address,
                price_per_month: dto.price_per_month,
                gender: dto.gender,
                description: dto.description ?? null,
                fasilities: { create: fasilitiesList.map((f) => ({ fasility: f })) },
                images: { create: files.map((f) => ({ file: f.filename })) },
            },
            select: this.kosSelect,
        });
        return { message: 'Kos berhasil ditambahkan!', data: this.format(kos) };
    }
    async update(id, ownerId, dto, files) {
        const existing = await this.prisma.kos.findFirst({ where: { id, user_id: ownerId } });
        if (!existing)
            throw new common_1.NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');
        const updateData = { ...dto };
        if (files.length > 0) {
            updateData.images = { create: files.map((f) => ({ file: f.filename })) };
        }
        const kos = await this.prisma.kos.update({ where: { id }, data: updateData, select: this.kosSelect });
        return { message: 'Kos berhasil diupdate!', data: this.format(kos) };
    }
    async remove(id, ownerId) {
        const kos = await this.prisma.kos.findFirst({ where: { id, user_id: ownerId }, include: { images: true } });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');
        kos.images.forEach((img) => {
            const filePath = path.join(process.cwd(), 'uploads/kos', img.file);
            if (fs.existsSync(filePath))
                fs.unlinkSync(filePath);
        });
        await this.prisma.kos.delete({ where: { id } });
        return { message: 'Kos berhasil dihapus!' };
    }
    async removeImage(imageId, ownerId) {
        const image = await this.prisma.kosImage.findFirst({ where: { id: imageId, kos: { user_id: ownerId } } });
        if (!image)
            throw new common_1.NotFoundException('Gambar tidak ditemukan atau bukan milik Anda.');
        const filePath = path.join(process.cwd(), 'uploads/kos', image.file);
        if (fs.existsSync(filePath))
            fs.unlinkSync(filePath);
        await this.prisma.kosImage.delete({ where: { id: imageId } });
        return { message: 'Gambar berhasil dihapus!' };
    }
};
exports.KosService = KosService;
exports.KosService = KosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], KosService);
//# sourceMappingURL=kos.service.js.map