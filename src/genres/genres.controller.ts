import {
  Body,
  Get,
  Post,
  Patch,
  Param,
  Delete,
  Controller,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiParam,
  ApiResponse,
  ApiOperation,
} from '@nestjs/swagger';

import { GenresService } from './genres.service';

@ApiTags('Genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  @ApiOperation({ summary: 'Get all genres' })
  @ApiResponse({ status: 200, description: 'List of genres retrieved successfully' })
  findAll() {
    return { genres: this.genresService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a genre by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
  @ApiResponse({ status: 200, description: 'Genre retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new genre' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Science Fiction' },
      },
      required: ['name'],
    },
  })
  @ApiResponse({ status: 201, description: 'Genre created successfully' })
  create(@Body() genre: { name: string }) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre' })
  @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string', example: 'Updated Genre Name' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Genre updated successfully' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() genreUpdate: { name?: string },
  ) {
    return this.genresService.update(id, genreUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a genre' })
  @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
  @ApiResponse({ status: 200, description: 'Genre deleted successfully' })
  @ApiResponse({ status: 404, description: 'Genre not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}

