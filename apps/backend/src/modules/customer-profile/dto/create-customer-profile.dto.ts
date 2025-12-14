import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCustomerProfileDto {
  @IsString()
  @IsNotEmpty()
  userId!: string;
}
