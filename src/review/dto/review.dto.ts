import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateReviewDto {
  @IsNotEmpty({ message: 'Komentar wajib diisi.' })
  @IsString()
  @MinLength(3, { message: 'Komentar minimal 3 karakter.' })
  comment: string;
}

export class ReplyReviewDto {
  @IsNotEmpty({ message: 'Balasan wajib diisi.' })
  @IsString()
  reply: string;
}
