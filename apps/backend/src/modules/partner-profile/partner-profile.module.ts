import { Module } from '@nestjs/common';
import { PartnerProfileService } from './partner-profile.service';
import { PartnerProfileController } from './partner-profile.controller';

@Module({
  controllers: [PartnerProfileController],
  providers: [PartnerProfileService],
})
export class PartnerProfileModule {}
