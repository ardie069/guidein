import { Module } from '@nestjs/common';

import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { PartnerProfileModule } from './modules/partner-profile/partner-profile.module';
import { CustomerProfileModule } from './modules/customer-profile/customer-profile.module';
import { PartnerCertificatesModule } from './modules/partner-certificates/partner-certificates.module';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    PartnerProfileModule,
    CustomerProfileModule,
    PartnerCertificatesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
