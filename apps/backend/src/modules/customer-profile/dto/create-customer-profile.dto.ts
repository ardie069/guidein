import { IsString, IsNotEmpty, IsJSON, IsOptional } from 'class-validator';

export class CreateCustomerProfileDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;

  @IsJSON()
  @IsString()
  @IsOptional()
  bank_account!: string;
}
