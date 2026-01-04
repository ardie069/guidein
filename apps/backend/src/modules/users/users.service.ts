import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { User, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto): Promise<ResponseProps<object>> {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new NotFoundException({
        code: 400,
        status: 'FAILURE',
        message: 'User already exists',
      });
    }

    const { password, ...rest } = createUserDto;
    const hashedPassword = await bcrypt.hash(password, 10);

    await this.prisma.user.create({
      data: {
        ...rest,
        password: hashedPassword,
      },
    });

    return ResponseData(
      {
        message: 'User created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<User>[]>> {
    const baseWhere: Prisma.UserWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.UserWhereInput = baseWhere;
    let searchWhere: Prisma.UserWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          { name: { contains: paginationDto.search, mode: 'insensitive' } },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.UserFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        addresses: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.user>(
      this.prisma.user,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        status: true,
        addresses: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'User not found',
      });
    }

    return ResponseData(user, 'SUCCESS', 200);
  }

  async update(id: string, updateUserDto: Partial<UpdateUserDto>) {
    await this.findOne(id);

    if (updateUserDto.password) {
      const hashedPassword = await bcrypt.hash(updateUserDto.password, 10);
      updateUserDto.password = hashedPassword;
    }

    const result = await this.prisma.user.update({
      where: { id: id },
      data: {
        ...updateUserDto,
        updatedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = await this.prisma.user.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
