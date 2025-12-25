import {
  Get,
  Body,
  Post,
  Param,
  Patch,
  Query,
  Delete,
  Controller,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBody,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiOperation,
} from '@nestjs/swagger';

import { BooksService } from './books.service';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: String,
    description: 'Set to "true" to include author details in the response',
  })
  @ApiResponse({ status: 200, description: 'List of books retrieved successfully' })
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    const shouldIncludeAuthor = includeAuthor === 'true';
    
    return { books: this.booksService.findAll(shouldIncludeAuthor) };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: String,
    description: 'Set to "true" to include author details in the response',
  })
  @ApiResponse({ status: 200, description: 'Book retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor') includeAuthor?: string,
  ) {
    const shouldIncludeAuthor = includeAuthor === 'true';
    
    return this.booksService.findOne(id, shouldIncludeAuthor);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'The Great Gatsby' },
        description: { type: 'string', example: 'A classic American novel' },
        authorId: { type: 'number', example: 1 },
        publisherId: { type: 'number', example: 1 },
        genreIds: { type: 'array', items: { type: 'number' }, example: [1, 2] },
      },
      required: ['title', 'authorId', 'publisherId'],
    },
  })
  @ApiResponse({ status: 201, description: 'Book created successfully' })
  @ApiResponse({ status: 404, description: 'Author or publisher not found' })
  create(
    @Body()
    book: {
      title: string;
      description?: string;
      authorId: number;
      publisherId: number;
      genreIds?: number[];
    },
  ) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Updated Book Title' },
        description: { type: 'string', example: 'Updated description' },
      },
    },
  })
  @ApiResponse({ status: 200, description: 'Book updated successfully' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    bookUpdate: {
      title?: string;
      description?: string;
    },
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', type: Number, description: 'Book ID' })
  @ApiResponse({ status: 200, description: 'Book deleted successfully' })
  @ApiResponse({ status: 404, description: 'Book not found' })
  @ApiResponse({ status: 400, description: 'Invalid ID format' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
