import { Module } from '@nestjs/common';
import { MountainsService } from './mountains.service';
import { MountainsController } from './mountains.controller';

@Module({
  controllers: [MountainsController],
  providers: [MountainsService],
})
export class MountainsModule {}
