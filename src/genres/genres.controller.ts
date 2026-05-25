import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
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
    findOne(@Param('id') id: string) {
        return this.genresService.findOne(Number(id));
    }

    //create a genre
    @Post()
    create(@Body('name') name: string) {
        return this.genresService.create(name);
    }

    //update a genre
    @Patch(':id')
    update(@Param('id') id: string, @Body('name') name: string) {
        return this.genresService.update(Number(id), name);
    }

    //delete a genre
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.genresService.delete(Number(id));
    }
}
