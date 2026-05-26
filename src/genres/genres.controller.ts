import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { GenresService } from './genres.service';

@Controller('genres')
export class GenresController {

    constructor (private readonly genresServive : GenresService) {}

    @Get()
    findAll()
    {
        return this.genresServive.findAll()
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id : number)
    {
        return this.genresServive.findOne(id)
    }

    @Post()
    create(@Body() genre : {type : string})
    {
        return this.genresServive.create(genre)
    }

    @Patch(':id')
    update(@Param('id' , ParseIntPipe) id: number,
    @Body() genreUpdate : {type? : string} )
    {
        return this.genresServive.update(id, genreUpdate)
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id : number)
    {
        return this.genresServive.delete(id)
    }
}
