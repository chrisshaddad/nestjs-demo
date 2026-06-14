import { Module, forwardRef } from '@nestjs/common';
import { GenresService } from './genres.service';
import { GenresController } from './genres.controller';
import { BooksModule } from 'src/books/books.module';

@Module({
  providers: [GenresService],
  controllers: [GenresController],
  exports: [GenresService],
  imports: [forwardRef(() => BooksModule)],
})
export class GenresModule {}
