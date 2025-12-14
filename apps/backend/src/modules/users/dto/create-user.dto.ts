import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsEnum,
  Length,
  IsOptional,
} from 'class-validator';
import { Role } from 'generated/prisma/client';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  name!: string;

  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsString()
  @IsNotEmpty()
  @Length(6, 100)
  password!: string;

  @IsEnum(Role)
  @IsNotEmpty()
  role!: Role;

  @IsString()
  @IsOptional()
  phone!: string;

  @IsString()
  @IsNotEmpty()
  addresses!: string;
}
