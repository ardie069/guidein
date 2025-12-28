import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  async getHello(): Promise<{
    status: string;
    message: string;
    uptime: number;
    version: string;
    environment: string;
  }> {
    const uptime = process.uptime();
    const version = process.version;
    const environment = process.env.NODE_ENV;
    // blank await
    await Promise.resolve();

    return {
      status: 'success',
      message: 'Hello World!',
      uptime,
      version,
      environment: environment || 'development',
    };
  }
}
