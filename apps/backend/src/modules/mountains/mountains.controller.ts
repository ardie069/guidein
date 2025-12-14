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
import { MountainsService } from './mountains.service';
import { CreateMountainDto } from './dto/create-mountain.dto';
import { UpdateMountainDto } from './dto/update-mountain.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('mountains')
export class MountainsController {
  constructor(private readonly mountainsService: MountainsService) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createMountainDto: CreateMountainDto) {
    return this.mountainsService.create(createMountainDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.mountainsService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mountainsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMountainDto: UpdateMountainDto,
  ) {
    return this.mountainsService.update(id, updateMountainDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.mountainsService.remove(id);
  }
}
