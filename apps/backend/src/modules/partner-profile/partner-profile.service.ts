import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePartnerProfileDto } from './dto/create-partner-profile.dto';
import { UpdatePartnerProfileDto } from './dto/update-partner-profile.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { PartnerProfile, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/paginatiob';

@Injectable()
export class PartnerProfileService {
  constructor(private prisma: PrismaService) {}

  async create(
    createPartnerProfileDto: CreatePartnerProfileDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.partnerProfile.create({
        data: {
          ...createPartnerProfileDto,
          is_identity_verified: false,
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
        message: 'Partner created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<PartnerProfile>[]>> {
    const baseWhere: Prisma.PartnerProfileWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.PartnerProfileWhereInput = baseWhere;
    let searchWhere: Prisma.PartnerProfileWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          { userId: { contains: paginationDto.search, mode: 'insensitive' } },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.PartnerProfileFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            addresses: true,
          },
        },
        is_identity_verified: true,
        is_open_for_booking: true,
        bank_account: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.partnerProfile>(
      this.prisma.partnerProfile,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.partnerProfile.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            addresses: true,
          },
        },
        is_identity_verified: true,
        is_open_for_booking: true,
        bank_account: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Partner not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updatePartnerProfileDto: UpdatePartnerProfileDto) {
    await this.findOne(id);

    const result = await this.prisma.partnerProfile.update({
      where: { id: id },
      data: {
        ...updatePartnerProfileDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.partnerProfile.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
