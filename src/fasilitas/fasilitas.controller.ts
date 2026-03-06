import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, ParseIntPipe } from '@nestjs/common';
import { FasilitasService } from './fasilitas.service';
import { AddFasilitasDto, UpdateFasilitasDto, ReplaceFasilitasDto } from './dto/fasilitas.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

@Controller('api/fasilities')
export class FasilitasController {
  constructor(private fasilitasService: FasilitasService) {}

  // GET /api/fasilities/:kosId
  @Get(':kosId')
  findByKos(@Param('kosId', ParseIntPipe) kosId: number) {
    return this.fasilitasService.findByKos(kosId);
  }

  // POST /api/fasilities/:kosId
  @Post(':kosId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  add(
    @Param('kosId', ParseIntPipe) kosId: number,
    @GetUser('id') ownerId: number,
    @Body() dto: AddFasilitasDto,
  ) {
    return this.fasilitasService.add(kosId, ownerId, dto);
  }

  // PUT /api/fasilities/replace/:kosId
  @Put('replace/:kosId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  replace(
    @Param('kosId', ParseIntPipe) kosId: number,
    @GetUser('id') ownerId: number,
    @Body() dto: ReplaceFasilitasDto,
  ) {
    return this.fasilitasService.replace(kosId, ownerId, dto);
  }

  // PUT /api/fasilities/:id
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  update(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('id') ownerId: number,
    @Body() dto: UpdateFasilitasDto,
  ) {
    return this.fasilitasService.update(id, ownerId, dto);
  }

  // DELETE /api/fasilities/:id
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  remove(@Param('id', ParseIntPipe) id: number, @GetUser('id') ownerId: number) {
    return this.fasilitasService.remove(id, ownerId);
  }
}
