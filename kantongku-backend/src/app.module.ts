import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PengeluaranModule } from './pengeluaran/pengeluaran.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [PrismaModule, PengeluaranModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
