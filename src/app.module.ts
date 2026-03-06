import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { KosModule } from './kos/kos.module';
import { FasilitasModule } from './fasilitas/fasilitas.module';
import { ReviewModule } from './review/review.module';
import { BookModule } from './book/book.module';
import { NotaModule } from './nota/nota.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    KosModule,
    FasilitasModule,
    ReviewModule,
    BookModule,
    NotaModule,
  ],
})
export class AppModule {}
