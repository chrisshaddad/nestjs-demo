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
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { GenresService } from './genres.service';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  @ApiOperation({ summary: 'Get all genres' })
  @ApiResponse({ status: 200, description: 'List of genres' })
  findAll() {
    return { genres: this.genresService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a genre by id' })
  @ApiResponse({ status: 200, description: 'The genre' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a genre' })
  @ApiResponse({ status: 201, description: 'Genre created' })
  create(@Body() genre: CreateGenreDto) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre' })
  @ApiResponse({ status: 200, description: 'Genre updated' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() genreUpdate: UpdateGenreDto,
  ) {
    return this.genresService.update(id, genreUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a genre' })
  @ApiResponse({ status: 200, description: 'Genre deleted' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
