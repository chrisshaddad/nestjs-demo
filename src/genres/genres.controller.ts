import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { GenresService } from './genres.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Controller('genres')
export class GenresController {
  constructor(private readonly genresService: GenresService) {}

    @Get()
    findAll() {
        return { genres: this.genresService.findAll() };
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.findOne(id);
    }

    @Post()
    create(@Body() genre: CreateGenreDto) {
        return this.genresService.create(genre);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() genreUpdate: UpdateGenreDto) {
        return this.genresService.update(id, genreUpdate);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.delete(id);
    }
}
