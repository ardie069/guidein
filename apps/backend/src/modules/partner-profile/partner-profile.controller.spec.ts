import { Test, TestingModule } from '@nestjs/testing';
import { PartnerProfileController } from './partner-profile.controller';
import { PartnerProfileService } from './partner-profile.service';

describe('PartnerProfileController', () => {
  let controller: PartnerProfileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PartnerProfileController],
      providers: [PartnerProfileService],
    }).compile();

    controller = module.get<PartnerProfileController>(PartnerProfileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
