import { Test, TestingModule } from '@nestjs/testing';
import { PartnerProfileService } from './partner-profile.service';

describe('PartnerProfileService', () => {
  let service: PartnerProfileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PartnerProfileService],
    }).compile();

    service = module.get<PartnerProfileService>(PartnerProfileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
