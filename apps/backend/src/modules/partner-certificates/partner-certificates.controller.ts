import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UsePipes,
  ValidationPipe,
  Query,
} from '@nestjs/common';
import { PartnerCertificatesService } from './partner-certificates.service';
import { CreatePartnerCertificateDto } from './dto/create-partner-certificate.dto';
import { UpdatePartnerCertificateDto } from './dto/update-partner-certificate.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('partner-certificates')
export class PartnerCertificatesController {
  constructor(
    private readonly partnerCertificatesService: PartnerCertificatesService,
  ) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createPartnerCertificateDto: CreatePartnerCertificateDto) {
    return this.partnerCertificatesService.create(createPartnerCertificateDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.partnerCertificatesService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partnerCertificatesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePartnerCertificateDto: UpdatePartnerCertificateDto,
  ) {
    return this.partnerCertificatesService.update(
      id,
      updatePartnerCertificateDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.partnerCertificatesService.remove(id);
  }
}
