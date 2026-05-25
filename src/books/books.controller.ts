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
  ApiCreatedResponse,
  ApiOkResponse,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { BooksService } from './books.service';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Include the author details in each book response.',
  })
  @ApiOkResponse({ description: 'Returns all books.' })
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return this.booksService.findAll(includeAuthor === 'true');
  }

  @Get(':id')
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    type: Boolean,
    description: 'Include the author details in the book response.',
  })
  @ApiOkResponse({ description: 'Returns one book.' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor') includeAuthor?: string,
  ) {
    return this.booksService.findOne(id, includeAuthor === 'true');
  }

  @Post()
  @ApiCreatedResponse({ description: 'Creates a book.' })
  create(@Body() book: CreateBookDto) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Updates a book.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() bookUpdate: UpdateBookDto,
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Deletes a book.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
