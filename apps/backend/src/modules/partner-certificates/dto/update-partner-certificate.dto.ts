import { PartialType } from '@nestjs/mapped-types';
import { CreatePartnerCertificateDto } from './create-partner-certificate.dto';

export class UpdatePartnerCertificateDto extends PartialType(CreatePartnerCertificateDto) {}
