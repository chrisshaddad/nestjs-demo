import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { PublishersService } from './publishers.service';

@Controller('publishers')
export class PublishersController {

    constructor (private readonly publishersService: PublishersService) {}

    @Get()
    findAll()
    {
        return this.publishersService.findAll()
    }

    @Get(':id')
    findOne(@Param('id',ParseIntPipe) id : number)
    {
        return this.publishersService.findOne(id)
    }

    @Post()
    create(@Body() publisher : {name : string})
    {
        return this.publishersService.create(publisher)
    }
}
