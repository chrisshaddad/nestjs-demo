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
import { ApiOperation } from '@nestjs/swagger';

@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all genres' })
  findAll() {
    return { genres: this.genresService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a genre by ID' })
  @ApiParam({
    name: 'id',
    description: 'The ID of the genre',
    required: true,
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new genre' })
  create(@Body() genre: { name: string }) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre by ID' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() genreUpdate: { name?: string },
  ) {
    return this.genresService.update(+id, genreUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a genre by ID' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(+id);
  }
}
