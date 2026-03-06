import { Controller, Get, Post, Put, Body, Param, Query, UseGuards, ParseIntPipe } from '@nestjs/common';
import { BookService } from './book.service';
import { CreateBookDto, UpdateBookStatusDto, FilterBookDto, HistoryBookDto } from './dto/book.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('api/books')
@UseGuards(JwtAuthGuard, RolesGuard)
export class BookController {
  constructor(private bookService: BookService) {}

  // GET /api/books/owner/all?status=pending&tanggal=2026-03&kos_id=1
  @Get('owner/all')
  @Roles('owner')
  findOwnerBookings(@GetUser('id') ownerId: number, @Query() dto: FilterBookDto) {
    return this.bookService.findOwnerBookings(ownerId, dto);
  }

  // GET /api/books/owner/history?bulan=2026-03
  @Get('owner/history')
  @Roles('owner')
  getHistory(@GetUser('id') ownerId: number, @Query() dto: HistoryBookDto) {
    return this.bookService.getHistory(ownerId, dto);
  }

  // GET /api/books/my/bookings
  @Get('my/bookings')
  @Roles('society')
  findMyBookings(@GetUser('id') userId: number) {
    return this.bookService.findMyBookings(userId);
  }

  // GET /api/books/detail/:bookId
  @Get('detail/:bookId')
  @Roles('society')
  findOne(@Param('bookId', ParseIntPipe) bookId: number, @GetUser('id') userId: number) {
    return this.bookService.findOne(bookId, userId);
  }

  // POST /api/books/:kosId
  @Post(':kosId')
  @Roles('society')
  create(
    @Param('kosId', ParseIntPipe) kosId: number,
    @GetUser('id') userId: number,
    @Body() dto: CreateBookDto,
  ) {
    return this.bookService.create(kosId, userId, dto);
  }

  // PUT /api/books/:bookId/cancel
  @Put(':bookId/cancel')
  @Roles('society')
  cancel(@Param('bookId', ParseIntPipe) bookId: number, @GetUser('id') userId: number) {
    return this.bookService.cancel(bookId, userId);
  }

  // PUT /api/books/:bookId/status
  @Put(':bookId/status')
  @Roles('owner')
  updateStatus(
    @Param('bookId', ParseIntPipe) bookId: number,
    @GetUser('id') ownerId: number,
    @Body() dto: UpdateBookStatusDto,
  ) {
    return this.bookService.updateStatus(bookId, ownerId, dto);
  }
}
