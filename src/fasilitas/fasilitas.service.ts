import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddFasilitasDto, UpdateFasilitasDto, ReplaceFasilitasDto } from './dto/fasilitas.dto';

@Injectable()
export class FasilitasService {
  constructor(private prisma: PrismaService) {}

  async findByKos(kosId: number) {
    const data = await this.prisma.kosFasility.findMany({ where: { kos_id: kosId }, orderBy: { id: 'asc' } });
    return { data };
  }

  async add(kosId: number, ownerId: number, dto: AddFasilitasDto) {
    const kos = await this.prisma.kos.findFirst({ where: { id: kosId, user_id: ownerId } });
    if (!kos) throw new NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');

    const list = Array.isArray(dto.fasility) ? dto.fasility : [dto.fasility];
    await this.prisma.kosFasility.createMany({ data: list.map((f) => ({ kos_id: kosId, fasility: f })) });

    return { message: 'Fasilitas berhasil ditambahkan!' };
  }

  async update(id: number, ownerId: number, dto: UpdateFasilitasDto) {
    const existing = await this.prisma.kosFasility.findFirst({ where: { id, kos: { user_id: ownerId } } });
    if (!existing) throw new NotFoundException('Fasilitas tidak ditemukan atau bukan milik Anda.');

    const updated = await this.prisma.kosFasility.update({ where: { id }, data: { fasility: dto.fasility } });
    return { message: 'Fasilitas berhasil diupdate!', data: updated };
  }

  async remove(id: number, ownerId: number) {
    const existing = await this.prisma.kosFasility.findFirst({ where: { id, kos: { user_id: ownerId } } });
    if (!existing) throw new NotFoundException('Fasilitas tidak ditemukan atau bukan milik Anda.');

    await this.prisma.kosFasility.delete({ where: { id } });
    return { message: 'Fasilitas berhasil dihapus!' };
  }

  async replace(kosId: number, ownerId: number, dto: ReplaceFasilitasDto) {
    const kos = await this.prisma.kos.findFirst({ where: { id: kosId, user_id: ownerId } });
    if (!kos) throw new NotFoundException('Kos tidak ditemukan atau bukan milik Anda.');

    await this.prisma.$transaction([
      this.prisma.kosFasility.deleteMany({ where: { kos_id: kosId } }),
      this.prisma.kosFasility.createMany({ data: dto.fasilities.map((f) => ({ kos_id: kosId, fasility: f })) }),
    ]);

    return { message: 'Fasilitas berhasil diperbarui!' };
  }
}
