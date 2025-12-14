import { PartialType } from '@nestjs/mapped-types';
import { CreatePartnerProfileDto } from './create-partner-profile.dto';

export class UpdatePartnerProfileDto extends PartialType(CreatePartnerProfileDto) {}
