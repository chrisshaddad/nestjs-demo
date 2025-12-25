import { Module } from '@nestjs/common';

import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { AuthorsModule } from './authors/authors.module';
import { PublishersModule } from './publishers/publishers.module';

@Module({
  imports: [AuthorsModule, BooksModule, PublishersModule, GenresModule],
})
export class AppModule {}
