import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePartnerScheduleBlockDto } from './dto/create-partner-schedule-block.dto';
import { UpdatePartnerScheduleBlockDto } from './dto/update-partner-schedule-block.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { PartnerScheduleBlocks, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class PartnerScheduleBlocksService {
  constructor(private prisma: PrismaService) {}

  async create(
    createPartnerScheduleBlockDto: CreatePartnerScheduleBlockDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.partnerScheduleBlocks.create({
        data: {
          ...createPartnerScheduleBlockDto,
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
        message: 'Partner Schedule Block created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<PartnerScheduleBlocks>[]>> {
    const baseWhere: Prisma.PartnerScheduleBlocksWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.PartnerScheduleBlocksWhereInput = baseWhere;
    let searchWhere: Prisma.PartnerScheduleBlocksWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          {
            partner: {
              id: { contains: paginationDto.search, mode: 'insensitive' },
              user: {
                name: { contains: paginationDto.search, mode: 'insensitive' },
              },
            },
          },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.PartnerScheduleBlocksFindManyArgs = {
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
        startDate: true,
        endDate: true,
        reason: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.partnerScheduleBlocks>(
      this.prisma.partnerScheduleBlocks,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.partnerScheduleBlocks.findUnique({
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
        startDate: true,
        endDate: true,
        reason: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Partner Schedule Block not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(
    id: string,
    updatePartnerScheduleBlockDto: UpdatePartnerScheduleBlockDto,
  ) {
    await this.findOne(id);

    const result = await this.prisma.partnerScheduleBlocks.update({
      where: { id: id },
      data: {
        ...updatePartnerScheduleBlockDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.partnerScheduleBlocks.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
