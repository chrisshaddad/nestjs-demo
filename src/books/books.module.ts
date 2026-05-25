import { Module } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { AuthorsModule } from '../authors/authors.module';

@Module({
  providers: [BooksService],
  controllers: [BooksController],
  imports: [AuthorsModule], //imported so BooksService can use AuthorsService to validate author IDs when creating or updating books
})
export class BooksModule {}
