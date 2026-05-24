import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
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
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

const parseIncludeAuthor = (value?: string): boolean => value === 'true';

@ApiTags('books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({
    summary: 'List books',
    description:
      'Use `includeAuthor=true` to nest the Author object per book.',
  })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    description: 'Set to `"true"` to include each book’s author.',
    example: 'true',
  })
  findAll(@Query('includeAuthor') includeAuthor?: string) {
    return {
      books: this.booksService.findAll(parseIncludeAuthor(includeAuthor)),
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get book by id' })
  @ApiParam({ name: 'id', type: Number, description: 'Book id (integer).' })
  @ApiQuery({
    name: 'includeAuthor',
    required: false,
    description: 'Set to `"true"` to include author on the book.',
    example: 'true',
  })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Query('includeAuthor') includeAuthor?: string,
  ) {
    return this.booksService.findOne(id, parseIncludeAuthor(includeAuthor));
  }

  @Post()
  @ApiOperation({ summary: 'Create book' })
  @ApiBody({ type: CreateBookDto })
  create(@Body() book: CreateBookDto) {
    return this.booksService.create(book);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update book (partial)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdateBookDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    bookUpdate: UpdateBookDto,
  ) {
    return this.booksService.update(id, bookUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete book by id' })
  @ApiParam({ name: 'id', type: Number })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.booksService.delete(id);
  }
}
