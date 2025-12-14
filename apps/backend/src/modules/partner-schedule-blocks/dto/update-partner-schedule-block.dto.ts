import { PartialType } from '@nestjs/mapped-types';
import { CreatePartnerScheduleBlockDto } from './create-partner-schedule-block.dto';

export class UpdatePartnerScheduleBlockDto extends PartialType(CreatePartnerScheduleBlockDto) {}
