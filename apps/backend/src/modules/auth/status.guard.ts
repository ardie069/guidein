import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class StatusGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<Request>();
    const user = req.user as { role: string; status: string };

    if (user.role === 'porter' && user.status !== 'verified') {
      throw new ForbiddenException('Porter belum diverifikasi');
    }

    return true;
  }
}
