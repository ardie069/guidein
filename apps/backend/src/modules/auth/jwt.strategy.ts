import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: 'JWT_SECRET_KEY', // nanti env
    });
  }

  async validate(payload: { id: string; role: string; status: string }) {
    await Promise.resolve();
    return {
      id: payload.id,
      role: payload.role,
      status: payload.status,
    };
  }
}
