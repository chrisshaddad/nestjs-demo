import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PublishersService } from './publishers.service';

@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  findAll() {
    return { books: this.publishersService.findAll() };
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.publishersService.findOne(+id);
  }

  @Post()
  create(
    @Body() book: Parameters<typeof PublishersService.prototype.create>[0],
  ) {
    return this.publishersService.create(book);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body()
    bookUpdate: Parameters<typeof PublishersService.prototype.update>[1],
  ) {
    return this.publishersService.update(+id, bookUpdate);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.publishersService.delete(+id);
  }
}
