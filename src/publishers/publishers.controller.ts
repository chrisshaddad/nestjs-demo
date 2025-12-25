import {
  Get,
  Body,
  Post,
  Patch,
  Param,
  Delete,
  Controller,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiParam,
  ApiResponse,
  ApiOperation,
} from '@nestjs/swagger';

import { PublishersService } from './publishers.service';

@ApiTags('Publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all publishers' })
  @ApiResponse({ status: 200, description: 'List of publishers retrieved successfully' })
  findAll() {
    return { publishers: this.publishersService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a publisher by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Publisher ID' })
  @ApiResponse({ status: 200, description: 'Publisher retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new publisher' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Penguin Classics' },
        email: { type: 'string', example: 'contact@penguinclassics.com' },
      },
      required: ['name', 'email'],
    },
  })
  @ApiResponse({ status: 201, description: 'Publisher created successfully' })
  create(
    @Body()
    publisher: {
      name: string;
      email: string;
    },
  ) {
    return this.publishersService.create(publisher);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher' })
  @ApiParam({ name: 'id', type: Number, description: 'Publisher ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Updated Publisher Name' },
        email: { type: 'string', example: 'updated@example.com' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Publisher updated successfully' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    publisherUpdate: {
      name?: string;
      email?: string;
    },
  ) {
    return this.publishersService.update(id, publisherUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publisher' })
  @ApiParam({ name: 'id', type: Number, description: 'Publisher ID' })
  @ApiResponse({ status: 200, description: 'Publisher deleted successfully' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}

