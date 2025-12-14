import { PartialType } from '@nestjs/mapped-types';
import { CreateMountainBadgeDto } from './create-mountain-badge.dto';

export class UpdateMountainBadgeDto extends PartialType(CreateMountainBadgeDto) {}
