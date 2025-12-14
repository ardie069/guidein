import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMountainBadgeDto } from './dto/create-mountain-badge.dto';
import { UpdateMountainBadgeDto } from './dto/update-mountain-badge.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { MountainBadges, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class MountainBadgesService {
  constructor(private prisma: PrismaService) {}

  async create(
    createMountainBadgeDto: CreateMountainBadgeDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.mountainBadges.create({
        data: {
          ...createMountainBadgeDto,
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
        message: 'Mountain Badge created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<MountainBadges>[]>> {
    const baseWhere: Prisma.MountainBadgesWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.MountainBadgesWhereInput = baseWhere;
    let searchWhere: Prisma.MountainBadgesWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          {
            mountain: {
              name: { contains: paginationDto.search, mode: 'insensitive' },
            },
            partner: {
              user: {
                name: { contains: paginationDto.search, mode: 'insensitive' },
              },
            },
          },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.MountainBadgesFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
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
        proofPhotoUrl: true,
        is_verified: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.mountainBadges>(
      this.prisma.mountainBadges,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.mountainBadges.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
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
        proofPhotoUrl: true,
        is_verified: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Mountain Badge not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateMountainBadgeDto: UpdateMountainBadgeDto) {
    await this.findOne(id);

    const result = await this.prisma.mountainBadges.update({
      where: { id: id },
      data: {
        ...updateMountainBadgeDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.mountainBadges.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
