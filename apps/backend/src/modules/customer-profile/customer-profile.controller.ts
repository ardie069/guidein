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
import { CustomerProfileService } from './customer-profile.service';
import { CreateCustomerProfileDto } from './dto/create-customer-profile.dto';
import { UpdateCustomerProfileDto } from './dto/update-customer-profile.dto';
import { PaginationDto } from 'src/common/pagination/dto/pagination.dto';

@Controller('customer-profile')
export class CustomerProfileController {
  constructor(
    private readonly customerProfileService: CustomerProfileService,
  ) {}

  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() createCustomerProfileDto: CreateCustomerProfileDto) {
    return this.customerProfileService.create(createCustomerProfileDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.customerProfileService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.customerProfileService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateCustomerProfileDto: UpdateCustomerProfileDto,
  ) {
    return this.customerProfileService.update(id, updateCustomerProfileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.customerProfileService.remove(id);
  }
}
