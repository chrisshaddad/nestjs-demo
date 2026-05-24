import { Module, forwardRef } from '@nestjs/common';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { AuthorsModule } from 'src/authors/authors.module';
import { GenresModule } from '../genres/genres.module';

// BooksModule and GenresModule import each other. forwardRef(() => ...) defers resolving the
// partner until Nest bootstrap finishes wiring both modules, avoiding undefined imports during circular load.

@Module({
  providers: [BooksService],
  controllers: [BooksController],
  imports: [AuthorsModule, forwardRef(() => GenresModule)],
  exports: [BooksService],
})
export class BooksModule {}
