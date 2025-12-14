import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateServiceAddonDto } from './dto/create-service-addon.dto';
import { UpdateServiceAddonDto } from './dto/update-service-addon.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { ServiceAddons, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class ServiceAddonsService {
  constructor(private prisma: PrismaService) {}

  async create(
    createServiceAddonDto: CreateServiceAddonDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.serviceAddons.create({
        data: {
          ...createServiceAddonDto,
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
        message: 'Service Addon created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<ServiceAddons>[]>> {
    const baseWhere: Prisma.ServiceAddonsWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.ServiceAddonsWhereInput = baseWhere;
    let searchWhere: Prisma.ServiceAddonsWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [{ name: { contains: paginationDto.search, mode: 'insensitive' } }],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.ServiceAddonsFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        is_active: true,
        service: {
          select: {
            title: true,
          },
        },
        type: true,
        defaultPrice: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.serviceAddons>(
      this.prisma.serviceAddons,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.serviceAddons.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        name: true,
        is_active: true,
        service: {
          select: {
            title: true,
          },
        },
        type: true,
        defaultPrice: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Service Addon not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateServiceAddonDto: UpdateServiceAddonDto) {
    await this.findOne(id);

    const result = await this.prisma.serviceAddons.update({
      where: { id: id },
      data: {
        ...updateServiceAddonDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.serviceAddons.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
