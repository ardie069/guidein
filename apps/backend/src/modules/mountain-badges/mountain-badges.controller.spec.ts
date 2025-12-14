import { Test, TestingModule } from '@nestjs/testing';
import { MountainBadgesController } from './mountain-badges.controller';
import { MountainBadgesService } from './mountain-badges.service';

describe('MountainBadgesController', () => {
  let controller: MountainBadgesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MountainBadgesController],
      providers: [MountainBadgesService],
    }).compile();

    controller = module.get<MountainBadgesController>(MountainBadgesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
