import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePartnerProfileDto } from './dto/create-partner-profile.dto';
import { UpdatePartnerProfileDto } from './dto/update-partner-profile.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { PartnerProfile, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class PartnerProfileService {
  constructor(private prisma: PrismaService) {}

  async create(
    createPartnerProfileDto: CreatePartnerProfileDto,
  ): Promise<ResponseProps<object>> {
    const { userId, bank_account, ...rest } = createPartnerProfileDto;
    // cari id jika user ada
    const exist = await this.prisma.partnerProfile.findFirst({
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

    await this.prisma.partnerProfile.create({
      data: {
        ...rest,
        userId: userId,
        is_identity_verified: false,
        bank_account: bankAccount,
      },
    });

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
          {
            user: {
              name: { contains: paginationDto.search, mode: 'insensitive' },
            },
          },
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
            id: true,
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

  async findOne(id: string): Promise<ResponseProps<Partial<PartnerProfile>>> {
    const result = await this.prisma.partnerProfile.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        user: {
          select: {
            id: true,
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

  async update(
    id: string,
    updatePartnerProfileDto: Partial<UpdatePartnerProfileDto>,
  ) {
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

    const result = await this.prisma.partnerProfile.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
