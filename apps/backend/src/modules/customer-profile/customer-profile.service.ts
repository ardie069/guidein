import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateCustomerProfileDto } from './dto/create-customer-profile.dto';
import { UpdateCustomerProfileDto } from './dto/update-customer-profile.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { CustomerProfile, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class CustomerProfileService {
  constructor(private prisma: PrismaService) {}

  async create(
    createCustomerProfileDto: CreateCustomerProfileDto,
  ): Promise<ResponseProps<object>> {
    const { userId, bank_account, ...rest } = createCustomerProfileDto;

    const exist = await this.prisma.customerProfile.findFirst({
      where: {
        userId: userId,
      },
    });

    if (exist) {
      throw new ConflictException({
        code: 409,
        status: 'FAILURE',
        message: 'User already exist',
      });
    }

    const bankAccount: Prisma.JsonArray = JSON.parse(
      bank_account,
    ) as Prisma.JsonArray;

    await this.prisma.customerProfile.create({
      data: {
        ...rest,
        userId: userId,
        bank_account: bankAccount,
      },
    });

    return ResponseData(
      {
        message: 'Customer created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<CustomerProfile>[]>> {
    const baseWhere: Prisma.CustomerProfileWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.CustomerProfileWhereInput = baseWhere;
    let searchWhere: Prisma.CustomerProfileWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          { userId: { contains: paginationDto.search, mode: 'insensitive' } },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
          {
            user: {
              name: {
                contains: paginationDto.search,
                mode: 'insensitive',
              },
            },
          },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.CustomerProfileFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        bank_account: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            addresses: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.customerProfile>(
      this.prisma.customerProfile,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.customerProfile.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        bank_account: true,
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            addresses: true,
          },
        },

        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Customer not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateCustomerProfileDto: UpdateCustomerProfileDto) {
    await this.findOne(id);

    const result = await this.prisma.customerProfile.update({
      where: { id: id },
      data: {
        ...updateCustomerProfileDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = await this.prisma.customerProfile.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
