import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateKosDto, UpdateKosDto, FilterKosDto } from './dto/kos.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class KosService {
  private readonly BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

  constructor(private prisma: PrismaService) {}

  private imgUrl = (file: string) => `${this.BASE_URL}/uploads/kos/${file}`;

  private kosSelect = {
    id: true, name: true, address: true, description: true,
    price_per_month: true, gender: true, is_available: true,
    created_at: true, updated_at: true,
    owner:      { select: { id: true, name: true, phone: true, email: true } },
    images:     { select: { id: true, file: true } },
    fasilities: { select: { id: true, fasility: true } },
  };

  private format = (kos: any) => ({
    ...kos,
    images: kos.images?.map((img) => ({ ...img, url: this.imgUrl(img.file) })),
  });

  // ─── GET ALL KOS ─────────────────────────────────────────────
  async findAll(dto: FilterKosDto) {
    const where: any = { is_available: true };
    if (dto.gender) where.gender = dto.gender;
    if (dto.search) where.OR = [
      { name:    { contains: dto.search } },
      { address: { contains: dto.search } },
    ];

    const list = await this.prisma.kos.findMany({ where, select: this.kosSelect, orderBy: { created_at: 'desc' } });
    return { total: list.length, data: list.map(this.format) };
  }

  // ─── GET KOS BY ID ────────────────────────────────────────────
  async findOne(id: number) {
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
    if (!kos) throw new NotFoundException('Kos tidak ditemukan.');
    return { data: this.format(kos) };
  }

  // ─── GET KOS MILIK OWNER ──────────────────────────────────────
  async findMyKos(ownerId: number) {
    const list = await this.prisma.kos.findMany({
      where: { user_id: ownerId },
      select: { ...this.kosSelect, _count: { select: { books: { where: { status: 'pending' } } } } },
      orderBy: { created_at: 'desc' },
    });

    const data = list.map((k) => ({ ...this.format(k), total_pending: k._count.books, _count: undefined }));
    return { total: data.length, data };
  }

  // ─── CREATE KOS ───────────────────────────────────────────────
  async create(ownerId: number, dto: CreateKosDto, files: Express.Multer.File[]) {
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
        images:     { create: files.map((f) => ({ file: f.filename })) },
      },
      select: this.kosSelect,
    });

    return { message: 'Kos berhasil ditambahkan!', data: this.format(kos) };
  }

  // ─── UPDATE KOS ───────────────────────────────────────────────
  async update(id: number, ownerId: number, dto: UpdateKosDto, files: Express.Multer.File[]) {
    const existing = await this.prisma.kos.findFirst({ where: { id, user_id: ownerId } });
    if (!existing) throw new NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');

    const updateData: any = { ...dto };
    if (files.length > 0) {
      updateData.images = { create: files.map((f) => ({ file: f.filename })) };
    }

    const kos = await this.prisma.kos.update({ where: { id }, data: updateData, select: this.kosSelect });
    return { message: 'Kos berhasil diupdate!', data: this.format(kos) };
  }

  // ─── DELETE KOS ───────────────────────────────────────────────
  async remove(id: number, ownerId: number) {
    const kos = await this.prisma.kos.findFirst({ where: { id, user_id: ownerId }, include: { images: true } });
    if (!kos) throw new NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');

    kos.images.forEach((img) => {
      const filePath = path.join(process.cwd(), 'uploads/kos', img.file);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    });

    await this.prisma.kos.delete({ where: { id } });
    return { message: 'Kos berhasil dihapus!' };
  }

  // ─── DELETE GAMBAR ────────────────────────────────────────────
  async removeImage(imageId: number, ownerId: number) {
    const image = await this.prisma.kosImage.findFirst({ where: { id: imageId, kos: { user_id: ownerId } } });
    if (!image) throw new NotFoundException('Gambar tidak ditemukan atau bukan milik Anda.');

    const filePath = path.join(process.cwd(), 'uploads/kos', image.file);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await this.prisma.kosImage.delete({ where: { id: imageId } });
    return { message: 'Gambar berhasil dihapus!' };
  }
}
