import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PublishersService } from './publishers.service';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { Publisher } from './entities/publisher.entity';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new publisher' })
  @ApiResponse({
    status: 201,
    description: 'The publisher has been successfully created.',
    type: Publisher,
  })
  create(@Body() createPublisherDto: CreatePublisherDto): Publisher {
    return this.publishersService.create(createPublisherDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all publishers' })
  @ApiResponse({
    status: 200,
    description: 'Return all publishers.',
    type: [Publisher],
  })
  findAll(): Publisher[] {
    return this.publishersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a publisher by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the publisher to retrieve',
  })
  @ApiResponse({
    status: 200,
    description: 'Return the publisher.',
    type: Publisher,
  })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  findOne(@Param('id', ParseIntPipe) id: number): Publisher {
    return this.publishersService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the publisher to update',
  })
  @ApiResponse({
    status: 200,
    description: 'The publisher has been successfully updated.',
    type: Publisher,
  })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePublisherDto: UpdatePublisherDto,
  ): Publisher {
    return this.publishersService.update(id, updatePublisherDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a publisher by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the publisher to delete',
  })
  @ApiResponse({
    status: 204,
    description: 'The publisher has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.publishersService.delete(id);
  }
}
