import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { GenresService } from './genres.service';

@Controller('genres')
export class GenresController {
    constructor(private readonly genresService: GenresService) {}

    //return all genres
    @Get()
    findAll() {
        return this.genresService.findAll();
    }

    //return genre by id
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.findOne(id);
    }

    //create a genre
    @Post()
    create(@Body('name') name: string) {
        return this.genresService.create(name);
    }

    //update a genre
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body('name') name: string) {
        return this.genresService.update(id, name);
    }

    //delete a genre
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.delete(id);
    }
}
