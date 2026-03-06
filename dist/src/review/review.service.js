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
exports.ReviewService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ReviewService = class ReviewService {
    constructor(prisma) {
        this.prisma = prisma;
        this.reviewSelect = {
            id: true, comment: true, reply: true, replied_at: true, created_at: true,
            user: { select: { id: true, name: true, avatar: true } },
        };
    }
    async findByKos(kosId) {
        const data = await this.prisma.review.findMany({
            where: { kos_id: kosId },
            select: this.reviewSelect,
            orderBy: { created_at: 'desc' },
        });
        return { total: data.length, data };
    }
    async create(kosId, userId, dto) {
        const kos = await this.prisma.kos.findUnique({ where: { id: kosId } });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan.');
        const review = await this.prisma.review.create({
            data: { kos_id: kosId, user_id: userId, comment: dto.comment },
            select: this.reviewSelect,
        });
        return { message: 'Komentar berhasil ditambahkan!', data: review };
    }
    async remove(reviewId, userId) {
        const review = await this.prisma.review.findFirst({ where: { id: reviewId, user_id: userId } });
        if (!review)
            throw new common_1.NotFoundException('Review tidak ditemukan atau bukan milik Anda.');
        await this.prisma.review.delete({ where: { id: reviewId } });
        return { message: 'Review berhasil dihapus!' };
    }
    async findOwnerReviews(ownerId) {
        const data = await this.prisma.review.findMany({
            where: { kos: { user_id: ownerId } },
            select: { ...this.reviewSelect, kos: { select: { id: true, name: true } } },
            orderBy: { created_at: 'desc' },
        });
        return { total: data.length, data };
    }
    async reply(reviewId, ownerId, dto) {
        const review = await this.prisma.review.findFirst({ where: { id: reviewId, kos: { user_id: ownerId } } });
        if (!review)
            throw new common_1.NotFoundException('Review tidak ditemukan atau bukan kos Anda.');
        await this.prisma.review.update({ where: { id: reviewId }, data: { reply: dto.reply, replied_at: new Date() } });
        return { message: 'Balasan berhasil dikirim!' };
    }
};
exports.ReviewService = ReviewService;
exports.ReviewService = ReviewService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReviewService);
//# sourceMappingURL=review.service.js.map