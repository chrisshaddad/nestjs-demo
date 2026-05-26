import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  // TODO: Implement book controller methods
  @Get()
  findAll(@Query('includeAuthor') includeAuthor : string )
  {
    console.log('GET /books called');
    return this.booksService.findAll(includeAuthor)
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id : number)
  {
    return this.booksService.findOne(id)
  }

  @Post()
  create(@Body() book : {title : string; authorId: number,publisherId: number, genreId : number[]})
  {
    return this.booksService.create(book)
  }


  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number,
          @Body() bookUpdate : {title?: string; authorId?: number, publisherId? : number, genreId : number[]})
  {
    return this.booksService.update(id,bookUpdate)
  }


  @Delete(':id')
  delete(@Param('id' ,ParseIntPipe) id:number)
  {
    return this.booksService.delete(id)
  }

 

}
