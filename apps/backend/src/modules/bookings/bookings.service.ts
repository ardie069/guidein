import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from './dto/create-booking.dto';
import { UpdateBookingDto } from './dto/update-booking.dto';
import { PrismaService } from '../../prisma/prisma.service';
import { ResponseData, ResponseProps } from 'src/middleware/ResponseData';
import { Bookings, Prisma } from 'generated/prisma/client';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { paginate, PagingResult } from 'src/common/pagination/pagination';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(
    createBookingDto: CreateBookingDto,
  ): Promise<ResponseProps<object>> {
    try {
      await this.prisma.bookings.create({
        data: {
          ...createBookingDto,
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
        message: 'Booking created successfully',
      },
      'SUCCESS',
      201,
    );
  }

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<PagingResult<Partial<Bookings>[]>> {
    const baseWhere: Prisma.BookingsWhereInput = {
      deletedAt: null,
    };

    let where: Prisma.BookingsWhereInput = baseWhere;
    let searchWhere: Prisma.BookingsWhereInput = {};

    if (paginationDto.search) {
      searchWhere = {
        OR: [
          {
            bookingCode: {
              contains: paginationDto.search,
              mode: 'insensitive',
            },
          },
          { id: { contains: paginationDto.search, mode: 'insensitive' } },
        ],
      };
    }

    where = {
      AND: [baseWhere, searchWhere],
    };

    const queryOptions: Prisma.BookingsFindManyArgs = {
      where,
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        bookingCode: true,
        customer: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        partner: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        service: {
          select: {
            title: true,
          },
        },
        startDate: true,
        endDate: true,
        status: true,
        totalPrice: true,
        orderDetails: true,
        uploadedRequiredDocs: true,
        createdAt: true,
        updatedAt: true,
      },
    };
    return paginate<typeof this.prisma.bookings>(
      this.prisma.bookings,
      paginationDto.page,
      paginationDto.limit,
      queryOptions,
    );
  }

  async findOne(id: string) {
    const result = await this.prisma.bookings.findUnique({
      where: { id: id, deletedAt: null },
      select: {
        id: true,
        bookingCode: true,
        customer: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        partner: {
          select: {
            user: {
              select: {
                name: true,
              },
            },
          },
        },
        service: {
          select: {
            title: true,
          },
        },
        startDate: true,
        endDate: true,
        status: true,
        totalPrice: true,
        orderDetails: true,
        uploadedRequiredDocs: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!result) {
      throw new NotFoundException({
        code: 404,
        status: 'FAILURE',
        message: 'Booking not found',
      });
    }

    return ResponseData(result, 'SUCCESS', 200);
  }

  async update(id: string, updateBookingDto: UpdateBookingDto) {
    await this.findOne(id);

    const result = await this.prisma.bookings.update({
      where: { id: id },
      data: {
        ...updateBookingDto,
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }

  async remove(id: string) {
    await this.findOne(id);

    const result = this.prisma.bookings.update({
      where: { id: id },
      data: {
        deletedAt: new Date(),
      },
    });

    return ResponseData(result, 'SUCCESS', 200);
  }
}
