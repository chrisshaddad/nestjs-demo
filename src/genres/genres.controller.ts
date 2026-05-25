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
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';
import { GenresService } from './genres.service';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  @ApiOkResponse({ description: 'Returns all genres.' })
  findAll() {
    return this.genresService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Returns one genre.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Creates a genre.' })
  create(@Body() genre: CreateGenreDto) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Updates a genre.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() genreUpdate: UpdateGenreDto,
  ) {
    return this.genresService.update(id, genreUpdate);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Deletes a genre.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.delete(id);
  }
}
