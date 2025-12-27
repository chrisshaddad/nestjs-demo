import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { get } from 'http';
import { pipe } from 'rxjs';
import { pipeline } from 'stream';
import { ApiBody, ApiOperation, ApiParam,ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  @Get()
  @ApiOperation({ summary: 'Retrieve all books' })
  @ApiQuery({ name: 'includeAuthor', required: false, type: Boolean, description: 'Include author details in the response' }) 
  findAll(@Query('includeAuthor') includeAuthor: string) {
    const include = includeAuthor && includeAuthor.toLowerCase() == 'true'?true:false;
    return { books: this.booksService.findAll(include) };
  }

  @Get('/:id')
  @ApiOperation({ summary: 'Retrieve a book by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the book' })  
  findOne(@Param('id',ParseIntPipe) id: string) {
    return this.booksService.findOne(+id);
  }
  @Get('/bypublisher/:publisherId')
  @ApiOperation({ summary: 'Retrieve books by Publisher ID' })
  @ApiParam({ name: 'publisherId', type: Number, description: 'The ID of the publisher' })
  findByPublisher(@Param('publisherId') publisherId: string) {
    return this.booksService.findbyPublisher(+publisherId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiBody({ schema: { example: { title: 'Book Title', authorId: 1, publisherId: 1, genreids: [1, 2] } } })
  create(@Body() book: { title: string; authorId: number; publisherId: number; genreids: number[] }) {
    return this.booksService.create(book);
  }

  @Patch('/:id')
  @ApiOperation({ summary: 'Update an existing book' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the book to update' })
  @ApiBody({ schema: { example: { title: 'Updated Title', authorId: 2 } } })
  update(
    @Param('id',ParseIntPipe) id: string,
    @Body() bookUpdate: { title?: string; authorId?: number },
  ) {
    return this.booksService.update(+id, bookUpdate);
  }
  

  @Delete('/:id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the book to delete' })
  delete(@Param('id',ParseIntPipe) id: string) {
    return this.booksService.delete(+id);
  }

}
