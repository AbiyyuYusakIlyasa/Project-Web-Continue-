import {
  IsString,
  IsIn,
  IsDateString,
  IsInt,
  Min,
  MinLength,
  IsOptional,
} from 'class-validator';

export class CreatePengeluaranDto {
  @IsString()
  @MinLength(2)
  nama: string;

  @IsString()
  @IsIn(['Makanan', 'Transportasi', 'Jajan', 'Kuliah', 'Lainnya'])
  kategori: string;

  @IsDateString()
  tanggal: string;

  @IsInt()
  @Min(1)
  jumlah: number;

  @IsOptional()
  @IsString()
  keterangan?: string;
}
