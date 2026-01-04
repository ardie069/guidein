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
  UseGuards,
} from '@nestjs/common';
import { PartnerProfileService } from './partner-profile.service';
import { CreatePartnerProfileDto } from './dto/create-partner-profile.dto';
import { UpdatePartnerProfileDto } from './dto/update-partner-profile.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';

@Controller('partner-profile')
export class PartnerProfileController {
  constructor(private readonly partnerProfileService: PartnerProfileService) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createPartnerProfileDto: CreatePartnerProfileDto) {
    return this.partnerProfileService.create(createPartnerProfileDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.partnerProfileService.findAll(paginationDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partnerProfileService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePartnerProfileDto: UpdatePartnerProfileDto,
  ) {
    return this.partnerProfileService.update(id, updatePartnerProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.partnerProfileService.remove(id);
  }
}
