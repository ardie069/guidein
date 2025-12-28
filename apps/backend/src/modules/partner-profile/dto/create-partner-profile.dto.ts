import {
  IsString,
  IsOptional,
  IsNotEmpty,
  IsBoolean,
  IsJSON,
} from 'class-validator';

export class CreatePartnerProfileDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsString()
  @IsOptional()
  bio?: string;

  @IsString()
  @IsOptional()
  ktp?: string;

  @IsBoolean()
  @IsNotEmpty()
  is_open_for_booking!: boolean;

  @IsJSON()
  @IsString()
  @IsOptional()
  bank_account!: string;
}
