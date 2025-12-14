import { Module } from '@nestjs/common';
import { PartnerCertificatesService } from './partner-certificates.service';
import { PartnerCertificatesController } from './partner-certificates.controller';

@Module({
  controllers: [PartnerCertificatesController],
  providers: [PartnerCertificatesService],
})
export class PartnerCertificatesModule {}
