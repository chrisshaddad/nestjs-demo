import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { PublishersService } from './publishers.service';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOperation({ summary: 'Get all publishers' })
  @ApiResponse({ status: 200, description: 'List of publishers' })
  findAll() {
    return { publishers: this.publishersService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a publisher by id' })
  @ApiResponse({ status: 200, description: 'The publisher' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a publisher' })
  @ApiResponse({ status: 201, description: 'Publisher created' })
  create(@Body() publisher: CreatePublisherDto) {
    return this.publishersService.create(publisher);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher' })
  @ApiResponse({ status: 200, description: 'Publisher updated' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() publisherUpdate: UpdatePublisherDto,
  ) {
    return this.publishersService.update(id, publisherUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publisher' })
  @ApiResponse({ status: 200, description: 'Publisher deleted' })
  @ApiResponse({ status: 404, description: 'Publisher not found' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
