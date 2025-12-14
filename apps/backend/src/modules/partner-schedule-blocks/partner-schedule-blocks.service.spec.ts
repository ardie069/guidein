import { Test, TestingModule } from '@nestjs/testing';
import { PartnerScheduleBlocksService } from './partner-schedule-blocks.service';

describe('PartnerScheduleBlocksService', () => {
  let service: PartnerScheduleBlocksService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PartnerScheduleBlocksService],
    }).compile();

    service = module.get<PartnerScheduleBlocksService>(PartnerScheduleBlocksService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
