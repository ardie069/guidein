import { Test, TestingModule } from '@nestjs/testing';
import { PartnerCertificatesController } from './partner-certificates.controller';
import { PartnerCertificatesService } from './partner-certificates.service';

describe('PartnerCertificatesController', () => {
  let controller: PartnerCertificatesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PartnerCertificatesController],
      providers: [PartnerCertificatesService],
    }).compile();

    controller = module.get<PartnerCertificatesController>(PartnerCertificatesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
