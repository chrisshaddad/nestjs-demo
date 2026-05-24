import { Module, forwardRef } from '@nestjs/common';
import { GenresController } from './genres.controller';
import { GenresService } from './genres.service';
import { BooksModule } from '../books/books.module';

// BooksModule and GenresModule import each other; forwardRef() defers resolving the peer module
// until Nest finishes bootstrap, avoiding undefined module references from circular imports.

@Module({
  controllers: [GenresController],
  providers: [GenresService],
  imports: [forwardRef(() => BooksModule)],
  exports: [GenresService],
})
export class GenresModule {}
