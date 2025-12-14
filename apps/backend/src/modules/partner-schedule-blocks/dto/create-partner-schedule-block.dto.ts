import { IsString, IsNotEmpty, IsDate, IsOptional } from 'class-validator';

export class CreatePartnerScheduleBlockDto {
  @IsString()
  @IsNotEmpty()
  partnerId!: string;

  @IsDate()
  @IsNotEmpty()
  startDate!: string;

  @IsDate()
  @IsNotEmpty()
  endDate!: string;

  @IsString()
  @IsOptional()
  reason?: string;
}
