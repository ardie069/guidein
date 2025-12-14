import { Module } from '@nestjs/common';
import { MountainBadgesService } from './mountain-badges.service';
import { MountainBadgesController } from './mountain-badges.controller';

@Module({
  controllers: [MountainBadgesController],
  providers: [MountainBadgesService],
})
export class MountainBadgesModule {}
