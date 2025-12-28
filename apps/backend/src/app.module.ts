import { Module } from '@nestjs/common';

import { PrismaModule } from './prisma/prisma.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { PartnerProfileModule } from './modules/partner-profile/partner-profile.module';
import { CustomerProfileModule } from './modules/customer-profile/customer-profile.module';
import { PartnerCertificatesModule } from './modules/partner-certificates/partner-certificates.module';
import { PartnerScheduleBlocksModule } from './modules/partner-schedule-blocks/partner-schedule-blocks.module';
import { ServicesModule } from './modules/services/services.module';
import { MountainsModule } from './modules/mountains/mountains.module';
import { ServiceAddonsModule } from './modules/service-addons/service-addons.module';
import { MountainBadgesModule } from './modules/mountain-badges/mountain-badges.module';
import { BookingsModule } from './modules/bookings/bookings.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    PartnerProfileModule,
    CustomerProfileModule,
    PartnerCertificatesModule,
    PartnerScheduleBlocksModule,
    ServicesModule,
    MountainsModule,
    ServiceAddonsModule,
    MountainBadgesModule,
    BookingsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
