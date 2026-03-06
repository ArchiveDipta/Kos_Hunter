import { Module } from '@nestjs/common';
import { NotaController } from './nota.controller';
import { NotaService } from './nota.service';

@Module({
  controllers: [NotaController],
  providers: [NotaService],
})
export class NotaModule {}
