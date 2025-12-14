import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { Services, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class ServicesService {
  constructor(private prisma: PrismaService) {}

  async create(
    createServiceDto: CreateServiceDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.services.create({
        data: {
          ...createServiceDto,
        },
      });
    } catch (error) {
      console.log(error);
      throw new NotFoundException({
        code: 500,
        status: 'FAILURE',
        message: 'Internal Server Error',
      });
    }

    return ResponseData(
      {
        message: 'Service created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<Services>[]>> {
    const baseWhere: Prisma.ServicesWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.ServicesWhereInput = baseWhere;
    let searchWhere: Prisma.ServicesWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          { title: { contains: paginationDto.search, mode: 'insensitive' } },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.ServicesFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        description: true,
        base_price: true,
        is_active: true,
        partner: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        mountain: {
          select: {
            name: true,
          },
        },
        bookings: true,
        serviceAddons: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.services>(
      this.prisma.services,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.services.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        title: true,
        description: true,
        base_price: true,
        is_active: true,
        partner: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        mountain: {
          select: {
            name: true,
          },
        },
        bookings: true,
        serviceAddons: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Service not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateServiceDto: UpdateServiceDto) {
    await this.findOne(id);

    const result = await this.prisma.services.update({
      where: { id: id },
      data: {
        ...updateServiceDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.services.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
