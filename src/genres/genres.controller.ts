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
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { GenresService } from './genres.service';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @ApiOperation({ summary: 'Get all genres' })
  @Get()
  findAll() {
    return this.genresService.findAll();
  }

  @ApiOperation({ summary: 'Get a single genre by ID' })
  @ApiParam({ name: 'id', type: Number })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new genre' })
  @Post()
  create(@Body() genre: CreateGenreDto) {
    return this.genresService.create(genre);
  }

  @ApiOperation({ summary: 'Update a genre' })
  @ApiParam({ name: 'id', type: Number })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() genre: UpdateGenreDto) {
    return this.genresService.update(id, genre);
  }

  @ApiOperation({ summary: 'Delete a genre' })
  @ApiParam({ name: 'id', type: Number })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
