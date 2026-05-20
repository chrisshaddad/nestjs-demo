import {Body, Controller, Delete, Get, Param, Patch, Post, Query, ParseIntPipe, ParseBoolPipe} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(@Query('includeAuthor', new ParseBoolPipe({ optional: true })) includeAuthor?: boolean) {
    return this.booksService.findAll(includeAuthor);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor', new ParseBoolPipe({ optional: true })) includeAuthor?: boolean
  ) {
    return this.booksService.findOne(id, includeAuthor);
  }

  @Post()
  create(@Body() createBookDto: { title: string; authorId: number; publisherId: number; genreIds: number[] }) {
    return this.booksService.create(createBookDto);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: { title?: string; authorId?: number; publisherId?: number; genreIds?: number[] }
  ) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }

}
