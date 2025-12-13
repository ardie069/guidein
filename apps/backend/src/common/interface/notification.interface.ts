export interface INotificationService {
  send(to: string, title: string, body: string): Promise<void>;
}

export const NOTIFICATION_SERVICE: string = 'INotificationService';
