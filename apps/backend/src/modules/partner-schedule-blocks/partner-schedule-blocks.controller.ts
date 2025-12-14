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
import { PartnerScheduleBlocksService } from './partner-schedule-blocks.service';
import { CreatePartnerScheduleBlockDto } from './dto/create-partner-schedule-block.dto';
import { UpdatePartnerScheduleBlockDto } from './dto/update-partner-schedule-block.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('partner-schedule-blocks')
export class PartnerScheduleBlocksController {
  constructor(
    private readonly partnerScheduleBlocksService: PartnerScheduleBlocksService,
  ) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createPartnerScheduleBlockDto: CreatePartnerScheduleBlockDto) {
    return this.partnerScheduleBlocksService.create(
      createPartnerScheduleBlockDto,
    );
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.partnerScheduleBlocksService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.partnerScheduleBlocksService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updatePartnerScheduleBlockDto: UpdatePartnerScheduleBlockDto,
  ) {
    return this.partnerScheduleBlocksService.update(
      id,
      updatePartnerScheduleBlockDto,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.partnerScheduleBlocksService.remove(id);
  }
}
