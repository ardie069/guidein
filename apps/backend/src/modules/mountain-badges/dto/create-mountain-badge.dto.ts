import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

export class CreateMountainBadgeDto {
  @IsString()
  @IsNotEmpty()
  mountainId!: string;

  @IsString()
  @IsNotEmpty()
  partnerId!: string;

  @IsString()
  @IsNotEmpty()
  proofPhotoUrl!: string;

  @IsBoolean()
  @IsNotEmpty()
  is_verified!: boolean;
}
