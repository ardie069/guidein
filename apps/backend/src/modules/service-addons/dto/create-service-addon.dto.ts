import { IsDecimal, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ServiceType } from 'generated/prisma/enums';

export class CreateServiceAddonDto {
  @IsString()
  @IsNotEmpty()
  serviceId!: string;

  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsDecimal()
  @IsNotEmpty()
  defaultPrice!: number;

  @IsEnum(ServiceType)
  @IsNotEmpty()
  type!: ServiceType;

  @IsString()
  @IsNotEmpty()
  is_active!: boolean;
}
