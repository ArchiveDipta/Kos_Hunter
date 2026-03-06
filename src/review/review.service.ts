import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto, ReplyReviewDto } from './dto/review.dto';

@Injectable()
export class ReviewService {
  constructor(private prisma: PrismaService) {}

  private reviewSelect = {
    id: true, comment: true, reply: true, replied_at: true, created_at: true,
    user: { select: { id: true, name: true, avatar: true } },
  };

  async findByKos(kosId: number) {
    const data = await this.prisma.review.findMany({
      where: { kos_id: kosId },
      select: this.reviewSelect,
      orderBy: { created_at: 'desc' },
    });
    return { total: data.length, data };
  }

  async create(kosId: number, userId: number, dto: CreateReviewDto) {
    const kos = await this.prisma.kos.findUnique({ where: { id: kosId } });
    if (!kos) throw new NotFoundException('Kos tidak ditemukan.');

    const review = await this.prisma.review.create({
      data: { kos_id: kosId, user_id: userId, comment: dto.comment },
      select: this.reviewSelect,
    });
    return { message: 'Komentar berhasil ditambahkan!', data: review };
  }

  async remove(reviewId: number, userId: number) {
    const review = await this.prisma.review.findFirst({ where: { id: reviewId, user_id: userId } });
    if (!review) throw new NotFoundException('Review tidak ditemukan atau bukan milik Anda.');

    await this.prisma.review.delete({ where: { id: reviewId } });
    return { message: 'Review berhasil dihapus!' };
  }

  async findOwnerReviews(ownerId: number) {
    const data = await this.prisma.review.findMany({
      where: { kos: { user_id: ownerId } },
      select: { ...this.reviewSelect, kos: { select: { id: true, name: true } } },
      orderBy: { created_at: 'desc' },
    });
    return { total: data.length, data };
  }

  async reply(reviewId: number, ownerId: number, dto: ReplyReviewDto) {
    const review = await this.prisma.review.findFirst({ where: { id: reviewId, kos: { user_id: ownerId } } });
    if (!review) throw new NotFoundException('Review tidak ditemukan atau bukan kos Anda.');

    await this.prisma.review.update({ where: { id: reviewId }, data: { reply: dto.reply, replied_at: new Date() } });
    return { message: 'Balasan berhasil dikirim!' };
  }
}
