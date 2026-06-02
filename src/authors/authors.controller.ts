import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AuthorsService } from './authors.service';

@Controller('authors') //all routes here start with /authors
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {} //dependency injection of AuthorsService so we can use it to handle requests

  @Get() // GET /authors
  findAll() {
    return { authors: this.authorsService.findAll() };
  }

  @Get(':id') // GET /authors/1
  findOne(@Param('id') id: string) {
    return this.authorsService.findOne(+id);//the + converts the string ID from the URL to a number, which is what AuthorsService expects
  }

  @Post() // POST /authors
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @Patch(':id') // PATCH /authors/1
  update(
    @Param('id') id: string,
    @Body() authorUpdate: { name?: string; email?: string },
  ) {
    return this.authorsService.update(+id, authorUpdate);
  }

  @Delete(':id') // DELETE /authors/1
  delete(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}
