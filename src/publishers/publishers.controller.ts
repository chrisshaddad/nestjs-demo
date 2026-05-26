import {Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PublishersService } from './publishers.service';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOperation({ summary: 'List publishers' })
  @ApiResponse({ status: 200, description: 'Publishers returned successfully.' })
  findAll() {
    return { publishers: this.publishersService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a publisher by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Publisher returned successfully.' })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a publisher' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string', example: 'Chapman & Hall' },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Publisher created successfully.' })
  create(@Body() publisher: { name: string }) {
    return this.publishersService.create(publisher);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Publisher updated successfully.' })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() publisherUpdate: { name?: string },
  ) {
    return this.publishersService.update(id, publisherUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publisher' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Publisher deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Publisher not found.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
