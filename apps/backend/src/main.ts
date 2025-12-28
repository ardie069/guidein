import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import 'reflect-metadata';
import dontev from 'dotenv';
import { PrismaService } from './prisma/prisma.service';

dontev.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const prismaService = app.get(PrismaService);
  try {
    await prismaService.$queryRaw`SELECT 1`;
    Logger.log('Berhasil terhubung ke database', 'Prisma');
  } catch (error) {
    const err = error as Error;
    Logger.error('Gagal terhubung ke database', err.stack, 'Prisma');
    await app.close();
    process.exit(1);
  }

  await app.listen(process.env.PORT ?? 3000);
  Logger.log(
    `Server berjalan di port ${process.env.PORT ?? 3000}`,
    'Bootstrap',
  );
}
void bootstrap();
