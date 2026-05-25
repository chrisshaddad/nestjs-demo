import { Controller, Get, Param, } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // TODO: Implement book controller methods

  //return all books
  @Get()
  findAll() {
    return this.booksService.findAll();
  }

  //return specific book by id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.booksService.findOne(Number(id));
  }

  
}
