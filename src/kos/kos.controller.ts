import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards, ParseIntPipe, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { KosService } from './kos.service';
import { CreateKosDto, UpdateKosDto, FilterKosDto } from './dto/kos.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { GetUser } from '../auth/decorators/get-user.decorator';

const multerOptions = {
  storage: diskStorage({
    destination: './uploads/kos',
    filename: (req, file, cb) => {
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, `kos-${unique}${extname(file.originalname)}`);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|webp/;
    const ok = allowed.test(extname(file.originalname).toLowerCase()) && allowed.test(file.mimetype);
    ok ? cb(null, true) : cb(new Error('Hanya file gambar yang diizinkan!'), false);
  },
  limits: { fileSize: 5 * 1024 * 1024 },
};

@Controller('api/kos')
export class KosController {
  constructor(private kosService: KosService) {}

  // GET /api/kos?gender=female&search=melati
  @Get()
  findAll(@Query() dto: FilterKosDto) {
    return this.kosService.findAll(dto);
  }

  // GET /api/kos/owner/my-kos
  @Get('owner/my-kos')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  findMyKos(@GetUser('id') ownerId: number) {
    return this.kosService.findMyKos(ownerId);
  }

  // GET /api/kos/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.kosService.findOne(id);
  }

  // POST /api/kos
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @UseInterceptors(FilesInterceptor('images', 10, multerOptions))
  create(
    @GetUser('id') ownerId: number,
    @Body() dto: CreateKosDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.kosService.create(ownerId, dto, files || []);
  }

  // PUT /api/kos/:id
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  @UseInterceptors(FilesInterceptor('images', 10, multerOptions))
  update(
    @Param('id', ParseIntPipe) id: number,
    @GetUser('id') ownerId: number,
    @Body() dto: UpdateKosDto,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.kosService.update(id, ownerId, dto, files || []);
  }

  // DELETE /api/kos/:id
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  remove(@Param('id', ParseIntPipe) id: number, @GetUser('id') ownerId: number) {
    return this.kosService.remove(id, ownerId);
  }

  // DELETE /api/kos/image/:imageId
  @Delete('image/:imageId')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('owner')
  removeImage(@Param('imageId', ParseIntPipe) imageId: number, @GetUser('id') ownerId: number) {
    return this.kosService.removeImage(imageId, ownerId);
  }
}
