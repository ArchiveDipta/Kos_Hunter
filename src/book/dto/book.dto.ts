import { IsDateString, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateBookDto {
  @IsNotEmpty({ message: 'Tanggal mulai wajib diisi.' })
  @IsDateString({}, { message: 'Format tanggal tidak valid. Gunakan YYYY-MM-DD.' })
  start_date: string;

  @IsNotEmpty({ message: 'Tanggal selesai wajib diisi.' })
  @IsDateString({}, { message: 'Format tanggal tidak valid. Gunakan YYYY-MM-DD.' })
  end_date: string;

  @IsOptional()
  @IsString()
  note?: string;
}

export class UpdateBookStatusDto {
  @IsNotEmpty({ message: 'Status wajib diisi.' })
  @IsEnum(['accept', 'reject'], { message: 'Status harus "accept" atau "reject".' })
  status: 'accept' | 'reject';
}

export class FilterBookDto {
  @IsOptional()
  @IsEnum(['pending', 'accept', 'reject'], { message: 'Status harus: pending, accept, atau reject.' })
  status?: 'pending' | 'accept' | 'reject';

  @IsOptional()
  @IsString()
  tanggal?: string; // Format: YYYY-MM

  @IsOptional()
  @IsString()
  kos_id?: string;
}

export class HistoryBookDto {
  @IsOptional()
  @IsString()
  bulan?: string; // Format: YYYY-MM

  @IsOptional()
  @IsDateString({}, { message: 'Format tanggal_awal tidak valid.' })
  tanggal_awal?: string;

  @IsOptional()
  @IsDateString({}, { message: 'Format tanggal_akhir tidak valid.' })
  tanggal_akhir?: string;
}
