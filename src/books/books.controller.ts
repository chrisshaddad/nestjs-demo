import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseBoolPipe,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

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
    description: 'Include author details when true',
  })
  findAll(
    @Query('includeAuthor', new DefaultValuePipe(false), ParseBoolPipe)
    includeAuthor: boolean,
  ) {
    return this.booksService.findAll(includeAuthor);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a book by id' })
  @ApiParam({ name: 'id', type: Number })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Include author details when true',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor', new DefaultValuePipe(false), ParseBoolPipe)
    includeAuthor: boolean,
  ) {
    return this.booksService.findOne(id, includeAuthor);
  }

  @Post()
  @ApiOperation({ summary: 'Create a book' })
  @ApiBody({ type: CreateBookDto })
  create(@Body() book: CreateBookDto) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a book' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBookDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() bookUpdate: UpdateBookDto,
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a book' })
  @ApiParam({ name: 'id', type: Number })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
