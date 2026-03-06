import { Injectable, ConflictException, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterSocietyDto, RegisterOwnerDto, LoginDto, UpdateProfileDto, ChangePasswordDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService, private jwt: JwtService) {}

  // ─── Register Society ───────────────────────────────────────
  async registerSociety(dto: RegisterSocietyDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email sudah digunakan.');

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { name: dto.name, email: dto.email, password: hashed, phone: dto.phone ?? null, role: 'society' },
      select: { id: true, name: true, email: true, role: true },
    });

    return { message: 'Registrasi society berhasil!', data: user };
  }

  // ─── Register Owner ─────────────────────────────────────────
  async registerOwner(dto: RegisterOwnerDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (existing) throw new ConflictException('Email sudah digunakan.');

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: { name: dto.name, email: dto.email, password: hashed, phone: dto.phone ?? null, role: 'owner' },
      select: { id: true, name: true, email: true, role: true },
    });

    return { message: 'Registrasi owner berhasil!', data: user };
  }

  // ─── Login ──────────────────────────────────────────────────
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Email atau password salah.');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Email atau password salah.');

    const token = this.jwt.sign({ id: user.id, name: user.name, email: user.email, role: user.role });

    return {
      message: 'Login berhasil!',
      data: {
        token,
        user: { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role, avatar: user.avatar },
      },
    };
  }

  // ─── Get Profile ────────────────────────────────────────────
  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true, phone: true, role: true, avatar: true, created_at: true },
    });
    if (!user) throw new NotFoundException('User tidak ditemukan.');
    return { data: user };
  }

  // ─── Update Profile ─────────────────────────────────────────
  async updateProfile(userId: number, dto: UpdateProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: { ...(dto.name && { name: dto.name }), ...(dto.phone !== undefined && { phone: dto.phone }) },
      select: { id: true, name: true, email: true, phone: true, role: true, avatar: true },
    });
    return { message: 'Profil berhasil diupdate!', data: user };
  }

  // ─── Change Password ────────────────────────────────────────
  async changePassword(userId: number, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    const isMatch = await bcrypt.compare(dto.old_password, user.password);
    if (!isMatch) throw new UnauthorizedException('Password lama tidak sesuai.');

    const hashed = await bcrypt.hash(dto.new_password, 10);
    await this.prisma.user.update({ where: { id: userId }, data: { password: hashed } });

    return { message: 'Password berhasil diubah!' };
  }
}
