import { Test, TestingModule } from '@nestjs/testing';
import { PartnerScheduleBlocksController } from './partner-schedule-blocks.controller';
import { PartnerScheduleBlocksService } from './partner-schedule-blocks.service';

describe('PartnerScheduleBlocksController', () => {
  let controller: PartnerScheduleBlocksController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PartnerScheduleBlocksController],
      providers: [PartnerScheduleBlocksService],
    }).compile();

    controller = module.get<PartnerScheduleBlocksController>(PartnerScheduleBlocksController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
