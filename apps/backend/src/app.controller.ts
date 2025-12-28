import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): Promise<{
    status: string;
    message: string;
    uptime: number;
    version: string;
    environment: string;
  }> {
    return this.appService.getHello();
  }
}
