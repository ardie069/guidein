import { Injectable, Logger } from '@nestjs/common';
import { INotificationService } from 'src/common/interface/notification.interface';

@Injectable()
export class ConsoleNotificationService implements INotificationService {
  private readonly logger = new Logger(ConsoleNotificationService.name);

  async send(to: string, title: string, body: string): Promise<void> {
    // dummy await
    await Promise.resolve();
    this.logger.log(`[DUMMY NOTIF] to: ${to}, title: ${title}, body: ${body}`);
  }
}
