import {
  IsDate,
  IsDecimal,
  IsEnum,
  IsNotEmpty,
  IsString,
} from 'class-validator';
import { BookingStatus } from 'generated/prisma/enums';

export class CreateBookingDto {
  @IsString()
  @IsNotEmpty()
  bookingCode!: string;

  @IsString()
  @IsNotEmpty()
  customerId!: string;

  @IsString()
  @IsNotEmpty()
  serviceId!: string;

  @IsString()
  @IsNotEmpty()
  partnerId!: string;

  @IsDate()
  @IsNotEmpty()
  startDate!: string;

  @IsDate()
  @IsNotEmpty()
  endDate!: string;

  @IsDecimal()
  @IsNotEmpty()
  totalPrice!: number;

  @IsEnum(BookingStatus)
  @IsNotEmpty()
  status!: BookingStatus;

  @IsString()
  @IsNotEmpty()
  orderDetails!: string;

  @IsString()
  @IsNotEmpty()
  uploadedRequiredDocs!: string;
}
