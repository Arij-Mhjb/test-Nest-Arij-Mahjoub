import { IsString, IsOptional, MinLength, IsBoolean, IsDateString } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsString()
  @MinLength(5, { message: 'Le titre doit contenir au moins 5 caractères' })
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(10, { message: 'La description doit contenir au moins 10 caractères' })
  description?: string;

  @IsOptional()
  @IsDateString()
  created_at?: Date;

  @IsOptional()
  @IsBoolean()
  status?: boolean;
}
