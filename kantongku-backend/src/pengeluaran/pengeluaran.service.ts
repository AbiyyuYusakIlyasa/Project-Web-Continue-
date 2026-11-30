import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePengeluaranDto } from './dto/create-pengeluaran.dto';
import { UpdatePengeluaranDto } from './dto/update-pengeluaran.dto';

@Injectable()
export class PengeluaranService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreatePengeluaranDto, userId: number) {
    return this.prisma.pengeluaran.create({
      data: {
        ...data,
        tanggal: new Date(data.tanggal),
        userId,
      },
    });
  }

  async findAll(userId: number) {
    return this.prisma.pengeluaran.findMany({
      where: { userId },
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number, userId: number) {
    const data = await this.prisma.pengeluaran.findFirst({
      where: { id, userId },
    });

    if (!data) {
      throw new NotFoundException('Pengeluaran tidak ditemukan');
    }

    return data;
  }

  async update(id: number, userId: number, data: UpdatePengeluaranDto) {
    await this.findOne(id, userId);

    return this.prisma.pengeluaran.update({
      where: { id },
      data: {
        ...data,
        tanggal: data.tanggal ? new Date(data.tanggal) : undefined,
      },
    });
  }

  async remove(id: number, userId: number) {
    await this.findOne(id, userId);

    return this.prisma.pengeluaran.delete({
      where: { id },
    });
  }
}
