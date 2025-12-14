import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMountainDto } from './dto/create-mountain.dto';
import { UpdateMountainDto } from './dto/update-mountain.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { Mountains, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class MountainsService {
  constructor(private prisma: PrismaService) {}

  async create(
    createMountainDto: CreateMountainDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.mountains.create({
        data: {
          ...createMountainDto,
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
        message: 'Mountain created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<Mountains>[]>> {
    const baseWhere: Prisma.MountainsWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.MountainsWhereInput = baseWhere;
    let searchWhere: Prisma.MountainsWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [{ name: { contains: paginationDto.search, mode: 'insensitive' } }],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.MountainsFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        name: true,
        image: true,
        description: true,
        location: true,
        elevation: true,
        additional_info: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.mountains>(
      this.prisma.mountains,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.mountains.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        name: true,
        image: true,
        description: true,
        location: true,
        elevation: true,
        additional_info: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Mountain not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateMountainDto: UpdateMountainDto) {
    await this.findOne(id);

    const result = await this.prisma.mountains.update({
      where: { id: id },
      data: {
        ...updateMountainDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.mountains.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
