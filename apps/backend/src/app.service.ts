import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}
  async getHello(): Promise<{
    status: string;
    message: string;
    uptime: number;
    version: string;
    database: string;
    environment: string;
  }> {
    const uptime = process.uptime();
    const version = process.version;
    const environment = process.env.NODE_ENV;
    // check connection database, return "pong" if connected
    const database = await this.prisma.$queryRaw`SELECT 1`;
    // blank await
    await Promise.resolve();

    return {
      status: 'success',
      message: 'Hello World!',
      uptime,
      version,
      database: database ? 'pong' : 'database not connected',
      environment: environment || 'development',
    };
  }
}
