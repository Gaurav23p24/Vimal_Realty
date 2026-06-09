import { Controller, Get } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { ApiResponse, Property } from '@repo/types';

@Controller('properties')
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  findAll(): ApiResponse<Property[]> {
    const properties = this.propertiesService.findAll();
    return {
      data: properties,
      meta: { total: properties.length },
    };
  }
}
