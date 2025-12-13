import { Module, Global } from '@nestjs/common';
import { ConsoleNotificationService } from './adapters/console-notification.service';
import { NOTIFICATION_SERVICE } from 'src/common/interface/notification.interface';

@Global()
@Module({
  providers: [
    {
      provide: NOTIFICATION_SERVICE as string,
      useClass: ConsoleNotificationService,
    },
  ],
  exports: [NOTIFICATION_SERVICE],
})
export class NotificationsModule {}
