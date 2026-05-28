import { Module } from '@nestjs/common';
import { AuthorsModule } from 'src/authors/authors.module';
import { PublishersModule } from 'src/publishers/publishers.module';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

@Module({
  providers: [BooksService],
  controllers: [BooksController],
  imports: [AuthorsModule, PublishersModule],
})
export class BooksModule {}
