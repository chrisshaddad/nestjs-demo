import { Module } from '@nestjs/common';
import { AuthorsModule } from '../authors/authors.module';
import { GenresModule } from '../genres/genres.module';
import { PublishersModule } from '../publishers/publishers.module';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';

@Module({
  providers: [BooksService],
  controllers: [BooksController],
  imports: [AuthorsModule, PublishersModule, GenresModule],
})
export class BooksModule {}
