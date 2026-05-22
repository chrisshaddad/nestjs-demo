import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return this.booksService.findAll(includeAuthor === 'true');
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  create(@Body() body: { title: string; authorId: number }) {
    return this.booksService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { title?: string; authorId?: number },
  ) {
    return this.booksService.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
  @Patch(':id/publisher')
  setPublisher(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: { publisherId: number },
  ) {
    return this.booksService.setPublisher(id, body.publisherId);
  }

  @Post(':id/genres/:genreId')
  addGenre(
    @Param('id', ParseIntPipe) id: number,
    @Param('genreId', ParseIntPipe) genreId: number,
  ) {
    return this.booksService.addGenre(id, genreId);
  }

  @Delete(':id/genres/:genreId')
  removeGenre(
    @Param('id', ParseIntPipe) id: number,
    @Param('genreId', ParseIntPipe) genreId: number,
  ) {
    return this.booksService.removeGenre(id, genreId);
  }
}
