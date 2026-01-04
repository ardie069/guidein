import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { LoginAuthDto, RegisterAuthDto } from './dto/create-auth.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
  ) {}

  async login(createAuth: LoginAuthDto): Promise<ResponseProps<object>> {
    try {
      const user = await this.prisma.user.findUnique({
        where: { email: createAuth.email },
      });

      if (!user) throw new UnauthorizedException('Invalid credentials');

      const passwordMatch: boolean = await bcrypt.compare(
        createAuth.password,
        user.password,
      );

      if (!passwordMatch) {
        throw new UnauthorizedException('Invalid credentials');
      }

      const payload = {
        id: user.id,
        role: user.role,
        status: user.status,
      };
      return ResponseData(
        {
          access_token: this.jwtService.sign(payload),
        },
        'SUCCESS',
        201,
      );
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Invalid credentials');
    }
  }

  async register(createAuth: RegisterAuthDto): Promise<ResponseProps<object>> {
    try {
      // check email already exists
      const existingUser = await this.prisma.user.findUnique({
        where: { email: createAuth.email },
      });

      if (existingUser) {
        throw new UnauthorizedException('Email already in use');
        // return ResponseData(
        //   { message: 'Email already in use' },
        //   'FAILURE',
        //   400,
        // );
      }

      const user = await this.prisma.user.create({
        data: {
          name: createAuth.name,
          email: createAuth.email,
          password: await bcrypt.hash(createAuth.password, 10),
          role: 'CUSTOMER',
          status: false,
        },
      });

      const payload = {
        id: user.id,
        role: user.role,
        status: user.status,
      };
      return ResponseData(
        {
          access_token: this.jwtService.sign(payload),
        },
        'SUCCESS',
        201,
      );
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException('Invalid credentials');
    }
  }
}
