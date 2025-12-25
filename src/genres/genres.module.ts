import { forwardRef, Module } from '@nestjs/common';
import { GenresService } from './genres.service';
import { GenresController } from './genres.controller';
import { BooksModule } from 'src/books/books.module';

@Module({
  controllers: [GenresController],
  providers: [GenresService],
  exports: [GenresService],
  imports: [forwardRef(() => BooksModule)],
})
export class GenresModule {}
