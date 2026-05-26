import {Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { GenresService } from './genres.service';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  @ApiOperation({ summary: 'List genres' })
  @ApiResponse({ status: 200, description: 'Genres returned successfully.' })
  findAll() {
    return { genres: this.genresService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a genre by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Genre returned successfully.' })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a genre' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name'],
      properties: {
        name: { type: 'string', example: 'Adventure' },
        description: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Genre created successfully.' })
  create(@Body() genre: { name: string; description?: string }) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a genre' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        description: { type: 'string' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Genre updated successfully.' })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() genreUpdate: { name?: string; description?: string },
  ) {
    return this.genresService.update(id, genreUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a genre' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Genre deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Genre not found.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
