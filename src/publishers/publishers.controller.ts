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
import { PublishersService } from './publishers.service';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';

@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

    @Get()
    findAll() {
      return { publishers: this.publishersService.findAll() };
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.publishersService.findOne(id);
    }

    @Post()
    create(@Body() publisher: CreatePublisherDto) {
      return this.publishersService.create(publisher);
    }

    @Patch(':id')
    update(
      @Param('id', ParseIntPipe) id: number,
      @Body() publisherUpdate: UpdatePublisherDto,
    ) {
      return this.publishersService.update(id, publisherUpdate);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
      return this.publishersService.delete(id);
    }
}
