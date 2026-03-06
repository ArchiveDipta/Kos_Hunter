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
exports.BookService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let BookService = class BookService {
    constructor(prisma) {
        this.prisma = prisma;
        this.bookSelect = {
            id: true, start_date: true, end_date: true, status: true, note: true, created_at: true,
            kos: {
                select: {
                    id: true, name: true, address: true, price_per_month: true, gender: true,
                    owner: { select: { id: true, name: true, phone: true, email: true } },
                },
            },
            user: { select: { id: true, name: true, email: true, phone: true } },
        };
    }
    async create(kosId, userId, dto) {
        const start = new Date(dto.start_date);
        const end = new Date(dto.end_date);
        if (start >= end)
            throw new common_1.BadRequestException('start_date harus sebelum end_date.');
        const kos = await this.prisma.kos.findFirst({ where: { id: kosId, is_available: true } });
        if (!kos)
            throw new common_1.NotFoundException('Kos tidak ditemukan atau tidak tersedia.');
        const conflict = await this.prisma.book.findFirst({
            where: {
                kos_id: kosId, user_id: userId,
                status: { in: ['pending', 'accept'] },
                NOT: { OR: [{ end_date: { lt: start } }, { start_date: { gt: end } }] },
            },
        });
        if (conflict)
            throw new common_1.ConflictException('Anda sudah memiliki booking aktif di tanggal tersebut.');
        const book = await this.prisma.book.create({
            data: { kos_id: kosId, user_id: userId, start_date: start, end_date: end, note: dto.note ?? null },
            select: this.bookSelect,
        });
        return { message: 'Pemesanan berhasil! Menunggu konfirmasi owner.', data: book };
    }
    async findMyBookings(userId) {
        const data = await this.prisma.book.findMany({
            where: { user_id: userId },
            select: this.bookSelect,
            orderBy: { created_at: 'desc' },
        });
        return { total: data.length, data };
    }
    async findOne(bookId, userId) {
        const book = await this.prisma.book.findFirst({ where: { id: bookId, user_id: userId }, select: this.bookSelect });
        if (!book)
            throw new common_1.NotFoundException('Data pemesanan tidak ditemukan.');
        return { data: book };
    }
    async cancel(bookId, userId) {
        const book = await this.prisma.book.findFirst({ where: { id: bookId, user_id: userId } });
        if (!book)
            throw new common_1.NotFoundException('Pemesanan tidak ditemukan.');
        if (book.status !== 'pending')
            throw new common_1.BadRequestException('Hanya booking pending yang bisa dibatalkan.');
        await this.prisma.book.update({ where: { id: bookId }, data: { status: 'reject' } });
        return { message: 'Pemesanan berhasil dibatalkan.' };
    }
    async findOwnerBookings(ownerId, dto) {
        const where = { kos: { user_id: ownerId } };
        if (dto.status)
            where.status = dto.status;
        if (dto.kos_id)
            where.kos_id = parseInt(dto.kos_id);
        if (dto.tanggal) {
            const [year, month] = dto.tanggal.split('-').map(Number);
            where.start_date = { gte: new Date(year, month - 1, 1), lt: new Date(year, month, 1) };
        }
        const data = await this.prisma.book.findMany({ where, select: this.bookSelect, orderBy: { created_at: 'desc' } });
        return { total: data.length, data };
    }
    async updateStatus(bookId, ownerId, dto) {
        const book = await this.prisma.book.findFirst({ where: { id: bookId, kos: { user_id: ownerId } } });
        if (!book)
            throw new common_1.NotFoundException('Pemesanan tidak ditemukan atau bukan kos Anda.');
        if (book.status !== 'pending')
            throw new common_1.BadRequestException('Hanya booking pending yang bisa diubah.');
        await this.prisma.book.update({ where: { id: bookId }, data: { status: dto.status } });
        return { message: `Pemesanan berhasil ${dto.status === 'accept' ? 'diterima' : 'ditolak'}!` };
    }
    async getHistory(ownerId, dto) {
        const where = { kos: { user_id: ownerId }, status: 'accept' };
        if (dto.bulan) {
            const [year, month] = dto.bulan.split('-').map(Number);
            where.start_date = { gte: new Date(year, month - 1, 1), lt: new Date(year, month, 1) };
        }
        if (dto.tanggal_awal && dto.tanggal_akhir) {
            where.start_date = { gte: new Date(dto.tanggal_awal), lte: new Date(dto.tanggal_akhir) };
        }
        const data = await this.prisma.book.findMany({ where, select: this.bookSelect, orderBy: { start_date: 'desc' } });
        const total_pendapatan = data.reduce((sum, b) => {
            const months = Math.ceil((new Date(b.end_date).getTime() - new Date(b.start_date).getTime()) / (1000 * 60 * 60 * 24 * 30));
            return sum + Number(b.kos.price_per_month) * months;
        }, 0);
        return { total: data.length, total_pendapatan, data };
    }
};
exports.BookService = BookService;
exports.BookService = BookService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BookService);
//# sourceMappingURL=book.service.js.map