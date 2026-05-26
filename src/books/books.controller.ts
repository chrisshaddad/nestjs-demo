import {Body,Controller,Delete,Get,Param,ParseIntPipe,Patch,Post,Query} from '@nestjs/common';
import {ApiBody,ApiOperation,ApiParam,ApiQuery,ApiResponse,ApiTags} from '@nestjs/swagger';
import { BooksService } from './books.service';
import type { CreateBookInput, UpdateBookInput } from './types/book.types';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'List books' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'When true, includes full author details in each book record.',
  })
  @ApiResponse({ status: 200, description: 'Books returned successfully.' })
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return { books: this.booksService.findAll(includeAuthor === 'true') };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Book returned successfully.' })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({
    schema: {
      type: 'object',
      required: [
        'title',
        'description',
        'publishedYear',
        'authorId',
        'publisherId',
        'genreIds',
      ],
      properties: {
        title: { type: 'string', example: 'Pride and Prejudice' },
        description: { type: 'string' },
        publishedYear: { type: 'number', example: 1813 },
        authorId: { type: 'number', example: 1 },
        publisherId: { type: 'number', example: 1 },
        genreIds: {
          type: 'array',
          items: { type: 'number' },
          example: [1, 2],
        },
      },
    },
  })
  @ApiResponse({ status: 201, description: 'Book created successfully.' })
  @ApiResponse({
    status: 404,
    description: 'Referenced author/publisher/genre was not found.',
  })
  create(@Body() book: CreateBookInput) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing book' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        description: { type: 'string' },
        publishedYear: { type: 'number' },
        authorId: { type: 'number' },
        publisherId: { type: 'number' },
        genreIds: { type: 'array', items: { type: 'number' } },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Book updated successfully.' })
  @ApiResponse({
    status: 404,
    description: 'Book or referenced author/publisher/genre was not found.',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() bookUpdate: UpdateBookInput,
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Book deleted successfully.' })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
