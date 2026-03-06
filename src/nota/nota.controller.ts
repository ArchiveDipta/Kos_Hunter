import { Controller, Get, Param, Res, UseGuards, ParseIntPipe } from '@nestjs/common';
import { Response } from 'express';
import { NotaService } from './nota.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('api/nota')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('society')
export class NotaController {
  constructor(private notaService: NotaService) {}

  // GET /api/nota/:bookId
  // → Mengembalikan data nota dalam format JSON
  @Get(':bookId')
  getNotaData(
    @Param('bookId', ParseIntPipe) bookId: number,
    @GetUser('id') userId: number,
  ) {
    return this.notaService.getNotaData(bookId, userId);
  }

  // GET /api/nota/:bookId/pdf
  // → Mengembalikan file PDF untuk didownload
  @Get(':bookId/pdf')
  async downloadPdf(
    @Param('bookId', ParseIntPipe) bookId: number,
    @GetUser('id') userId: number,
    @Res() res: Response,
  ) {
    return this.notaService.downloadPdf(bookId, userId, res);
  }
}
