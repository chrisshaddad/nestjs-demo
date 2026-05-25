import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { GetBooksQueryDto } from './dto/get-books-query.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { Book } from './entities/book.entity';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  @ApiResponse({
    status: 201,
    description: 'The book has been successfully created.',
    type: Book,
  })
  @ApiResponse({
    status: 400,
    description:
      'Invalid input or referenced author/publisher/genre does not exist.',
  })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all books' })
  @ApiQuery({
    name: 'includeAuthor',
    type: Boolean,
    required: false,
    description: 'Include author details in response',
  })
  @ApiResponse({ status: 200, description: 'Return all books.', type: [Book] })
  findAll(@Query() query: GetBooksQueryDto) {
    return this.booksService.findAll(query.includeAuthor);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the book to retrieve',
  })
  @ApiQuery({
    name: 'includeAuthor',
    type: Boolean,
    required: false,
    description: 'Include author details in response',
  })
  @ApiResponse({ status: 200, description: 'Return the book.', type: Book })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query() query: GetBooksQueryDto,
  ) {
    return this.booksService.findOne(id, query.includeAuthor);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a book by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the book to update',
  })
  @ApiResponse({
    status: 200,
    description: 'The book has been successfully updated.',
    type: Book,
  })
  @ApiResponse({
    status: 400,
    description:
      'Invalid input or referenced author/publisher/genre does not exist.',
  })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(id, updateBookDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a book by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the book to delete',
  })
  @ApiResponse({
    status: 204,
    description: 'The book has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Book not found.' })
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.delete(id);
  }
}
