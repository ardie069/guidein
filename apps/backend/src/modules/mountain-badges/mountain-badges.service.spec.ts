import { Test, TestingModule } from '@nestjs/testing';
import { MountainBadgesService } from './mountain-badges.service';

describe('MountainBadgesService', () => {
  let service: MountainBadgesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MountainBadgesService],
    }).compile();

    service = module.get<MountainBadgesService>(MountainBadgesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
