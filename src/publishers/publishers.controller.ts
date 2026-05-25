import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PublishersService } from './publishers.service';

@Controller('publishers')
export class PublishersController {
    constructor(private readonly publishersService: PublishersService) {}

    //return all publishers
    @Get()
    findAll() {
        return this.publishersService.findAll();
    }

    //return specific publisher by id
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.publishersService.findOne(Number(id));
    }

    //create a new publisher
    @Post()
    create(@Body('name') name: string) {
        return this.publishersService.create(name);
    }

    //update a publisher
    @Patch(':id')
    update(
        @Param('id') id: string,
        @Body('name') name: string,
    ) {
        return this.publishersService.update(Number(id), name);
    }

    //delete a publisher
    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.publishersService.delete(Number(id));
    }
}