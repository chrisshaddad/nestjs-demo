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
import { GenresService } from './genres.service';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  //return all genres
  @Get()
  @ApiOperation({ summary: 'Return all genres' })
  findAll() {
    return this.genresService.findAll();
  }

  //return genre by id
  @Get(':id')
  @ApiOperation({ summary: 'Return a genre by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  //create a genre
  @Post()
  @ApiOperation({ summary: 'Create a new genre' })
  create(@Body('name') name: string) {
    return this.genresService.create(name);
  }

  //update a genre
  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre' })
  update(@Param('id', ParseIntPipe) id: number, @Body('name') name: string) {
    return this.genresService.update(id, name);
  }

  //delete a genre
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a genre' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
