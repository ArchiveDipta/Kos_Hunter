import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsBoolean, Min, IsArray } from 'class-validator';
import { Transform, Type } from 'class-transformer';

// ─── Create Kos ───────────────────────────────────────────────
export class CreateKosDto {
  @IsNotEmpty({ message: 'Nama kos wajib diisi.' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'Alamat wajib diisi.' })
  @IsString()
  address: string;

  @IsNotEmpty({ message: 'Harga per bulan wajib diisi.' })
  @Transform(({ value }) => parseFloat(value))
  @IsNumber({}, { message: 'Harga harus berupa angka.' })
  @Min(1, { message: 'Harga minimal 1.' })
  price_per_month: number;

  @IsNotEmpty({ message: 'Gender wajib diisi.' })
  @IsEnum(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' })
  gender: 'male' | 'female' | 'all';

  @IsOptional()
  @IsString()
  description?: string;

  // Bisa string tunggal atau array (dari form-data)
  @IsOptional()
  fasilities?: string | string[];
}

// ─── Update Kos ───────────────────────────────────────────────
export class UpdateKosDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong.' })
  name?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @Transform(({ value }) => parseFloat(value))
  @IsNumber({}, { message: 'Harga harus berupa angka.' })
  price_per_month?: number;

  @IsOptional()
  @IsEnum(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' })
  gender?: 'male' | 'female' | 'all';

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  is_available?: boolean;
}

// ─── Filter/Query Kos ─────────────────────────────────────────
export class FilterKosDto {
  @IsOptional()
  @IsEnum(['male', 'female', 'all'], { message: 'Gender harus: male, female, atau all.' })
  gender?: 'male' | 'female' | 'all';

  @IsOptional()
  @IsString()
  search?: string;
}
