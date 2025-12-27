import { Controller,Get,Post,Patch,Delete,Query,Param,Body, ParseIntPipe } from '@nestjs/common';
import { privateDecrypt } from 'crypto';
import { PublishersService } from './publishers.service';
import { get } from 'http';

@Controller('publishers')
export class PublishersController {
    constructor(private readonly publishersService: PublishersService) {}

    @Get()
    findAll() {
        return { publishers: this.publishersService.findAll() };
    }

    @Get('/:id')
    findOne(@Query('id',ParseIntPipe) id: string) {
        return this.publishersService.findOne(+id);
    }

    @Get('/bycountry/:country')
    findByCountry(@Param('country') country: string) {
        return this.publishersService.findByCountry(country);
    }

    @Post()
    create(@Body() publisher: { name: string; country: string }) {
        return this.publishersService.create(publisher);
    }

    @Patch('/:id')
    update(
        @Param('id') id: string,
        @Body() publisherUpdate: { name?: string; country?: string },
    ) {
        return this.publishersService.update(+id, publisherUpdate);
    }

    @Delete('/:id')
    delete(@Param('id',ParseIntPipe) id: string) {
        return this.publishersService.delete(+id);
    }

}


