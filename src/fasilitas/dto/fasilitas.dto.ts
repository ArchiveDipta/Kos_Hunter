import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class AddFasilitasDto {
  // Bisa string tunggal atau array
  @IsNotEmpty({ message: 'Nama fasilitas wajib diisi.' })
  fasility: string | string[];
}

export class UpdateFasilitasDto {
  @IsNotEmpty({ message: 'Nama fasilitas wajib diisi.' })
  @IsString()
  fasility: string;
}

export class ReplaceFasilitasDto {
  @IsArray({ message: 'Fasilities harus berupa array.' })
  @IsString({ each: true, message: 'Setiap fasilitas harus berupa string.' })
  fasilities: string[];
}
