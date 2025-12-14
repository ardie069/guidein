import { Module } from '@nestjs/common';
import { ServiceAddonsService } from './service-addons.service';
import { ServiceAddonsController } from './service-addons.controller';

@Module({
  controllers: [ServiceAddonsController],
  providers: [ServiceAddonsService],
})
export class ServiceAddonsModule {}
