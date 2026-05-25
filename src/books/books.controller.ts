import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Patch,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto/update-book.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // TODO: Implement book controller methods

  //return all books
  @Get()
  @ApiOperation({ summary: 'Return all books' })
  findAll(@Query('includeAuthor') includeAuthor: string) {
    return this.booksService.findAll(includeAuthor === 'true');
  }

  //return specific book by id
  @Get(':id')
  @ApiOperation({ summary: 'Return a book by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.findOne(id);
  }

  //create a new book
  @Post()
  @ApiOperation({ summary: 'Create a new book' })
  create(@Body() createBookDto: CreateBookDto) {
    return this.booksService.create(createBookDto);
  }

  //update a book
  @Patch(':id')
  @ApiOperation({ summary: 'Update a book' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBookDto: UpdateBookDto,
  ) {
    return this.booksService.update(id, updateBookDto);
  }

  //delete a book
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
