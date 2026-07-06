import { Module } from '@nestjs/common';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';
import { AuthorsModule } from '../authors/authors.module';
import { PublishersModule } from '../publishers/publishers.module';
import { GenresModule } from '../genres/genres.module';

@Module({
  imports: [AuthorsModule, PublishersModule, GenresModule],
  controllers: [BooksController],
  providers: [BooksService],
})
export class BooksModule {}