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
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  //return all publishers
  @Get()
  @ApiOperation({ summary: 'Return all publishers' })
  findAll() {
    return this.publishersService.findAll();
  }

  //return specific publisher by id
  @Get(':id')
  @ApiOperation({ summary: 'Return a publisher by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  //create a new publisher
  @Post()
  @ApiOperation({ summary: 'Create a new publisher' })
  create(@Body('name') name: string) {
    return this.publishersService.create(name);
  }

  //update a publisher
  @Patch(':id')
  @ApiOperation({ summary: 'Update a publisher' })
  update(@Param('id', ParseIntPipe) id: number, @Body('name') name: string) {
    return this.publishersService.update(id, name);
  }

  //delete a publisher
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a publisher' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
