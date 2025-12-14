import { IsString, IsOptional, IsNotEmpty, IsBoolean } from 'class-validator';

export class CreatePartnerCertificateDto {
  @IsString()
  @IsNotEmpty()
  partnerId!: string;

  @IsString()
  @IsNotEmpty()
  imgUrl!: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsNotEmpty()
  isVerified!: boolean;
}
