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
import { PublishersService } from './publishers.service';
import { ApiOperation } from '@nestjs/swagger';

@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all publishers' })
  findAll() {
    return { publishers: this.publishersService.findAll() };
  }
  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a publisher by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return { publisher: this.publishersService.findOne(+id) };
  }
  @Post()
  @ApiOperation({ summary: 'Create a new publisher' })
  create(@Body() publisher: { name: string }) {
    return this.publishersService.create(publisher);
  }
  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher by ID' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() publisherUpdate: { name?: string },
  ) {
    return this.publishersService.update(+id, publisherUpdate);
  }
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publisher by ID' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(+id);
  }
}
