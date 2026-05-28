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
import { ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @ApiOperation({ summary: 'Get all books' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Embed full author object in each book',
  })
  @Get()
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return this.booksService.findAll(includeAuthor === 'true');
  }

  @ApiOperation({ summary: 'Get a single book by ID' })
  @ApiParam({ name: 'id', type: Number })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new book' })
  @Post()
  create(@Body() book: CreateBookDto) {
    return this.booksService.create(book);
  }

  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', type: Number })
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() book: UpdateBookDto) {
    return this.booksService.update(id, book);
  }

  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', type: Number })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
