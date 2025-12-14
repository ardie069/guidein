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
import { MountainBadgesService } from './mountain-badges.service';
import { CreateMountainBadgeDto } from './dto/create-mountain-badge.dto';
import { UpdateMountainBadgeDto } from './dto/update-mountain-badge.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('mountain-badges')
export class MountainBadgesController {
  constructor(private readonly mountainBadgesService: MountainBadgesService) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createMountainBadgeDto: CreateMountainBadgeDto) {
    return this.mountainBadgesService.create(createMountainBadgeDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.mountainBadgesService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mountainBadgesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMountainBadgeDto: UpdateMountainBadgeDto,
  ) {
    return this.mountainBadgesService.update(id, updateMountainBadgeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mountainBadgesService.remove(id);
  }
}
