import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiBody, ApiParam, ApiOperation } from '@nestjs/swagger';
import { GenresService } from './genres.service';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  // ---------- GET /genres ----------
  @ApiOperation({ summary: 'Get all genres' })
  @Get()
  findAll() {
    return this.genresService.findAll();
  }

  // ---------- GET /genres/:id ----------
  @ApiOperation({ summary: 'Get a single genre by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Genre ID',
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  // ---------- POST /genres ----------
  @ApiOperation({ summary: 'Create a new genre' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: {
          type: 'string',
          example: 'Technology',
        },
      },
    },
  })
  @Post()
  create(
    @Body()
    genre: {
      name: string;
    },
  ) {
    return this.genresService.create(genre);
  }

  // ---------- PATCH /genres/:id ----------
  @ApiOperation({ summary: 'Update an existing genre' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Genre ID',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          example: 'Technology (Updated)',
        },
      },
    },
  })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    genre: { name?: string },
  ) {
    return this.genresService.update(id, genre);
  }

  // ---------- DELETE /genres/:id ----------
  @ApiOperation({ summary: 'Delete a genre by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Genre ID',
  })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
