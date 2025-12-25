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
import {
  ApiTags,
  ApiQuery,
  ApiBody,
  ApiParam,
  ApiOperation,
} from '@nestjs/swagger';

import { BooksService } from './books.service';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Include author details in the response',
  })
  @Get()
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    const withAuthor = includeAuthor === 'true';
    return this.booksService.findAll(withAuthor);
  }

  @ApiOperation({ summary: 'Get a single book by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Book ID',
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['title', 'authorId'],
      properties: {
        title: {
          type: 'string',
          example: 'Clean Code',
        },
        authorId: {
          type: 'number',
          example: 1,
        },
        publisherId: {
          type: 'number',
          example: 1,
        },
        genreIds: {
          type: 'array',
          items: { type: 'number' },
          example: [1, 2],
        },
      },
    },
  })
  @Post()
  create(
    @Body()
    book: {
      title: string;
      authorId: number;
      publisherId?: number;
      genreIds?: number[];
    },
  ) {
    return this.booksService.create(book);
  }

  @ApiOperation({ summary: 'Update an existing book' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Book ID',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: {
          type: 'string',
          example: 'Clean Code (Updated)',
        },
        authorId: {
          type: 'number',
          example: 2,
        },
        publisherId: {
          type: 'number',
          example: 1,
        },
        genreIds: {
          type: 'array',
          items: { type: 'number' },
          example: [2, 3],
        },
      },
    },
  })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    bookUpdate: {
      title: string;
      authorId: number;
      publisherId?: number;
      genreIds?: number[];
    },
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @ApiOperation({ summary: 'Delete a book by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Book ID',
  })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
