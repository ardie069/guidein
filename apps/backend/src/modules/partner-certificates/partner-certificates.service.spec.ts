import { Test, TestingModule } from '@nestjs/testing';
import { PartnerCertificatesService } from './partner-certificates.service';

describe('PartnerCertificatesService', () => {
  let service: PartnerCertificatesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PartnerCertificatesService],
    }).compile();

    service = module.get<PartnerCertificatesService>(PartnerCertificatesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
