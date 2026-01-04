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
import { ApiBody, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all books' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Include author details in the response',
  })
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return { books: this.booksService.findAll(includeAuthor?.toLowerCase()) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a book by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the book' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({
    schema: {
      example: {
        title: 'Book Title',
        authorId: 1,
        publisherId: 1,
        genreids: [1, 2],
      },
    },
  })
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
  @ApiOperation({ summary: 'Update an existing book' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'The ID of the book to update',
  })
  @ApiBody({
    schema: {
      example: {
        id: 1,
        title: 'Updated Title',
        authorId: 2,
        publisherId: 1,
        genreId: [1, 2],
      },
    },
  })
  update(
    @Param('id', ParseIntPipe) id: number,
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
  @ApiOperation({ summary: 'Delete a book by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'The ID of the book to delete',
  })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(+id);
  }
}
