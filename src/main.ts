import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import * as fs from 'fs';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // ─── CORS ────────────────────────────────────────────────────
  app.enableCors({ origin: '*', methods: 'GET,POST,PUT,DELETE,OPTIONS', allowedHeaders: 'Content-Type,Authorization' });

  // ─── Validation Pipe Global ───────────────────────────────────
  // Semua DTO akan divalidasi otomatis di sini
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // Hapus field yang tidak ada di DTO
      forbidNonWhitelisted: false,
      transform: true,           // Auto transform tipe data
      transformOptions: { enableImplicitConversion: true },
      errorHttpStatusCode: 422,
    }),
  );

  // ─── Static Files (upload gambar) ────────────────────────────
  const uploadsDir = join(process.cwd(), 'uploads');
  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
  if (!fs.existsSync(join(uploadsDir, 'kos'))) fs.mkdirSync(join(uploadsDir, 'kos'), { recursive: true });

  app.useStaticAssets(uploadsDir, { prefix: '/uploads' });

  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);

  console.log('=========================================');
  console.log(`🚀 Kos Hunter API (NestJS) → port ${PORT}`);
  console.log(`🌐 http://localhost:${PORT}`);
  console.log('=========================================');
}

bootstrap();
