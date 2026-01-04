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
    return { books: this.booksService.findAll(includeAuthor?.toLowerCase()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.booksService.findOne(+id);
  }

  @Post()
  create(
    @Body()
    book: {
      title: string;
      authorId: number;
      publisherId: number;
      genreId: number[];
    },
  ) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: string,
    @Body()
    bookUpdate: {
      title?: string;
      authorId?: number;
      publisherId?: number;
      genreId?: number[];
    },
  ) {
    return this.booksService.update(+id, bookUpdate);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.booksService.delete(+id);
  }
}
