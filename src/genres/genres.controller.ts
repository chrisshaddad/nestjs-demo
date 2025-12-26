import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { GenresService } from './genres.service';

@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

  @Get()
  findAll() {
    return { books: this.genresService.findAll() };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.genresService.findOne(+id);
  }

  @Post()
  create(@Body() genre: Parameters<typeof GenresService.prototype.create>[0]) {
    return this.genresService.create(genre);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() genreUpdate: Parameters<typeof GenresService.prototype.update>[1],
  ) {
    return this.genresService.update(+id, genreUpdate);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.genresService.delete(+id);
  }
}
