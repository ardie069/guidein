import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMountainDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsInt()
  @IsNotEmpty()
  elevation!: number;

  @IsString()
  @IsOptional()
  image?: string;

  @IsString()
  @IsNotEmpty()
  additional_info?: string;
}
