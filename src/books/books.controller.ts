import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseBoolPipe, ParseIntPipe, Patch, Post, Put, Query } from '@nestjs/common';
import { BooksService } from './books.service';
import { ApiQuery, ApiParam, ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) { }

  // GET /books
  @ApiOperation({ summary: 'Get all books' })
  @ApiQuery({ name: 'includeAuthor', required: false, type: Boolean })
  @Get()
  findAll(
    @Query('includeAuthor', new DefaultValuePipe(false), ParseBoolPipe)
    includeAuthor: boolean) {
    return this.booksService.findAll(includeAuthor);
  }

  // GET /books/:id
  @ApiOperation({ summary: 'Get book by id' })
  @ApiParam({ name: 'id', type: Number })
  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor', new DefaultValuePipe(false), ParseBoolPipe)
    includeAuthor: boolean,
  ) {
    return includeAuthor ?
      this.booksService.findOneWithAuthor(id)
      : this.booksService.findOne(id);
  }

  // GET /books/author/:authorId
  @ApiOperation({ summary: 'Get books by author id' })
  @ApiParam({ name: 'authorId', type: Number })
  @Get('author/:authorId')
  findByAuthor(@Param('authorId', ParseIntPipe) authorId: number) {
    return this.booksService.findByAuthor(authorId);
  }

  // POST /books
  @ApiOperation({ summary: 'Create new book' })
  @ApiBody({
    schema: {
      example: {
        title: 'New Book',
        authorId: 1,
        publisherId: 1,
        genreIds: [1, 2],
      },
    },
  })
  @Post()
  create(@Body() bookData: any) {
    return this.booksService.create(
      bookData.title,
      bookData.authorId,
      bookData.publisherId,
      bookData.genreIds ?? [],
    );
  }
  // PATCH /books/:id
  @ApiOperation({ summary: 'Update book' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({
    schema: {
      example: {
        title: 'Updated Book',
        authorId: 1,
        publisherId: 1,
        genreIds: [1],
      },
    },
  })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() bookData: any) {
    return this.booksService.update(
      id,
      bookData.title,
      bookData.authorId,
      bookData.publisherId,
      bookData.genreIds ?? [],
    );
  }

  // DELETE /books/:id
  @ApiOperation({ summary: 'Delete book' })
  @ApiParam({ name: 'id', type: Number })
  @Delete(':id')
  delete(id: number) {
    return this.booksService.delete(id);
  }
}
