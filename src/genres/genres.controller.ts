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
import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { Genre } from './entities/genre.entity';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new genre' })
  @ApiResponse({
    status: 201,
    description: 'The genre has been successfully created.',
    type: Genre,
  })
  create(@Body() createGenreDto: CreateGenreDto): Genre {
    return this.genresService.create(createGenreDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all genres' })
  @ApiResponse({
    status: 200,
    description: 'Return all genres.',
    type: [Genre],
  })
  findAll(): Genre[] {
    return this.genresService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a genre by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the genre to retrieve',
  })
  @ApiResponse({ status: 200, description: 'Return the genre.', type: Genre })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  findOne(@Param('id', ParseIntPipe) id: number): Genre {
    return this.genresService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the genre to update',
  })
  @ApiResponse({
    status: 200,
    description: 'The genre has been successfully updated.',
    type: Genre,
  })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateGenreDto: UpdateGenreDto,
  ): Genre {
    return this.genresService.update(id, updateGenreDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a genre by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the genre to delete',
  })
  @ApiResponse({
    status: 204,
    description: 'The genre has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.genresService.delete(id);
  }
}
