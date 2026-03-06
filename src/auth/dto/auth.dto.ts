import { IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

// ─── Register Society ─────────────────────────────────────────
export class RegisterSocietyDto {
  @IsNotEmpty({ message: 'Nama wajib diisi.' })
  @IsString()
  name: string;

  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email wajib diisi.' })
  email: string;

  @IsNotEmpty({ message: 'Password wajib diisi.' })
  @MinLength(6, { message: 'Password minimal 6 karakter.' })
  password: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

// ─── Register Owner (sama dengan Society) ─────────────────────
export class RegisterOwnerDto extends RegisterSocietyDto {}

// ─── Login ────────────────────────────────────────────────────
export class LoginDto {
  @IsEmail({}, { message: 'Format email tidak valid.' })
  @IsNotEmpty({ message: 'Email wajib diisi.' })
  email: string;

  @IsNotEmpty({ message: 'Password wajib diisi.' })
  password: string;
}

// ─── Update Profile ───────────────────────────────────────────
export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty({ message: 'Nama tidak boleh kosong jika diisi.' })
  name?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

// ─── Change Password ──────────────────────────────────────────
export class ChangePasswordDto {
  @IsNotEmpty({ message: 'Password lama wajib diisi.' })
  old_password: string;

  @IsNotEmpty({ message: 'Password baru wajib diisi.' })
  @MinLength(6, { message: 'Password baru minimal 6 karakter.' })
  new_password: string;
}
