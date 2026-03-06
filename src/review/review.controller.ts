import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { ReviewService } from './review.service';
import { CreateReviewDto, ReplyReviewDto } from './dto/review.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('api/reviews')
export class ReviewController {
  constructor(private reviewService: ReviewService) {}

  // GET /api/reviews/owner/all
  @Get('owner/all')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  findOwnerReviews(@GetUser('id') ownerId: number) {
    return this.reviewService.findOwnerReviews(ownerId);
  }

  // PUT /api/reviews/reply/:reviewId
  @Put('reply/:reviewId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  reply(
    @Param('reviewId', ParseIntPipe) reviewId: number,
    @GetUser('id') ownerId: number,
    @Body() dto: ReplyReviewDto,
  ) {
    return this.reviewService.reply(reviewId, ownerId, dto);
  }

  // GET /api/reviews/:kosId
  @Get(':kosId')
  findByKos(@Param('kosId', ParseIntPipe) kosId: number) {
    return this.reviewService.findByKos(kosId);
  }

  // POST /api/reviews/:kosId
  @Post(':kosId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('society')
  create(
    @Param('kosId', ParseIntPipe) kosId: number,
    @GetUser('id') userId: number,
    @Body() dto: CreateReviewDto,
  ) {
    return this.reviewService.create(kosId, userId, dto);
  }

  // DELETE /api/reviews/:reviewId
  @Delete(':reviewId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('society')
  remove(
    @Param('reviewId', ParseIntPipe) reviewId: number,
    @GetUser('id') userId: number,
  ) {
    return this.reviewService.remove(reviewId, userId);
  }
}
