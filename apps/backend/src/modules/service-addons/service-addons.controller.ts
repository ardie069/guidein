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
import { ServiceAddonsService } from './service-addons.service';
import { CreateServiceAddonDto } from './dto/create-service-addon.dto';
import { UpdateServiceAddonDto } from './dto/update-service-addon.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('service-addons')
export class ServiceAddonsController {
  constructor(private readonly serviceAddonsService: ServiceAddonsService) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createServiceAddonDto: CreateServiceAddonDto) {
    return this.serviceAddonsService.create(createServiceAddonDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.serviceAddonsService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.serviceAddonsService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateServiceAddonDto: UpdateServiceAddonDto,
  ) {
    return this.serviceAddonsService.update(id, updateServiceAddonDto);
  }
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.serviceAddonsService.remove(id);
  }
}
