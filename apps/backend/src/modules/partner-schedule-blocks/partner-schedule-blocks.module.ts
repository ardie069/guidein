import { Module } from '@nestjs/common';
import { PartnerScheduleBlocksService } from './partner-schedule-blocks.service';
import { PartnerScheduleBlocksController } from './partner-schedule-blocks.controller';

@Module({
  controllers: [PartnerScheduleBlocksController],
  providers: [PartnerScheduleBlocksService],
})
export class PartnerScheduleBlocksModule {}
