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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const prisma_service_1 = require("../prisma/prisma.service");
let AuthService = class AuthService {
    constructor(prisma, jwt) {
        this.prisma = prisma;
        this.jwt = jwt;
    }
    async registerSociety(dto) {
        const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (existing)
            throw new common_1.ConflictException('Email sudah digunakan.');
        const hashed = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: { name: dto.name, email: dto.email, password: hashed, phone: dto.phone ?? null, role: 'society' },
            select: { id: true, name: true, email: true, role: true },
        });
        return { message: 'Registrasi society berhasil!', data: user };
    }
    async registerOwner(dto) {
        const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (existing)
            throw new common_1.ConflictException('Email sudah digunakan.');
        const hashed = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: { name: dto.name, email: dto.email, password: hashed, phone: dto.phone ?? null, role: 'owner' },
            select: { id: true, name: true, email: true, role: true },
        });
        return { message: 'Registrasi owner berhasil!', data: user };
    }
    async login(dto) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (!user)
            throw new common_1.UnauthorizedException('Email atau password salah.');
        const isMatch = await bcrypt.compare(dto.password, user.password);
        if (!isMatch)
            throw new common_1.UnauthorizedException('Email atau password salah.');
        const token = this.jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role });
        return {
            message: 'Login berhasil!',
            data: {
                token,
                user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, avatar: user.avatar },
            },
        };
    }
    async getProfile(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, phone: true, role: true, avatar: true, created_at: true },
        });
        if (!user)
            throw new common_1.NotFoundException('User tidak ditemukan.');
        return { data: user };
    }
    async updateProfile(userId, dto) {
        const user = await this.prisma.user.update({
            where: { id: userId },
            data: { ...(dto.name && { name: dto.name }), ...(dto.phone !== undefined && { phone: dto.phone }) },
            select: { id: true, name: true, email: true, phone: true, role: true, avatar: true },
        });
        return { message: 'Profil berhasil diupdate!', data: user };
    }
    async changePassword(userId, dto) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        const isMatch = await bcrypt.compare(dto.old_password, user.password);
        if (!isMatch)
            throw new common_1.UnauthorizedException('Password lama tidak sesuai.');
        const hashed = await bcrypt.hash(dto.new_password, 10);
        await this.prisma.user.update({ where: { id: userId }, data: { password: hashed } });
        return { message: 'Password berhasil diubah!' };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map