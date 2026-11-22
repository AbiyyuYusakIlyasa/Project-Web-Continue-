import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto';

@Injectable()
export class PengeluaranService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreatePengeluaranDto) {
    return this.prisma.pengeluaran.create({
      data: {
        nama: data.nama,
        kategori: data.kategori,
        tanggal: new Date(data.tanggal),
        jumlah: data.jumlah,
        keterangan: data.keterangan,
      },
    });
  }

  async findAll() {
    return this.prisma.pengeluaran.findMany({
      orderBy: {
        id: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const data = await this.prisma.pengeluaran.findUnique({
      where: { id },
    });

    if (!data) {
      throw new NotFoundException(
        `Pengeluaran dengan ID ${id} tidak ditemukan`,
      );
    }

    return data;
  }

  async update(id: number, data: UpdatePengeluaranDto) {
    await this.findOne(id);

    return this.prisma.pengeluaran.update({
      where: { id },
      data: {
        ...data,
        ...(data.tanggal !== undefined
          ? { tanggal: new Date(data.tanggal) }
          : {}),
      },
    });
  }

  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.pengeluaran.delete({
      where: { id },
    });
  }
}
