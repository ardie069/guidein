import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePartnerCertificateDto } from './dto/create-partner-certificate.dto';
import { UpdatePartnerCertificateDto } from './dto/update-partner-certificate.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { PartnerCertificates, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class PartnerCertificatesService {
  constructor(private prisma: PrismaService) {}

  async create(
    createPartnerCertificateDto: CreatePartnerCertificateDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.partnerCertificates.create({
        data: {
          ...createPartnerCertificateDto,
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
        message: 'Partner Certificate created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<PartnerCertificates>[]>> {
    const baseWhere: Prisma.PartnerCertificatesWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.PartnerCertificatesWhereInput = baseWhere;
    let searchWhere: Prisma.PartnerCertificatesWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          {
            partnerId: { contains: paginationDto.search, mode: 'insensitive' },
          },
          {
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

    const queryOptions: Prisma.PartnerCertificatesFindManyArgs = {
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
        imgUrl: true,
        description: true,
        is_verified: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.partnerCertificates>(
      this.prisma.partnerCertificates,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.partnerCertificates.findUnique({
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
        imgUrl: true,
        description: true,
        is_verified: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Partner Certificate not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(
    id: string,
    updatePartnerCertificateDto: UpdatePartnerCertificateDto,
  ) {
    await this.findOne(id);

    const result = await this.prisma.partnerCertificates.update({
      where: { id: id },
      data: {
        ...updatePartnerCertificateDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.partnerCertificates.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
