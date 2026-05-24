import { Module } from '@nestjs/common';
import { PublishersService } from './publishers.service';
import { PublishersController } from './publishers.controller';
import { BooksModule } from '../books/books.module';

@Module({
  providers: [PublishersService],
  controllers: [PublishersController],
  imports: [BooksModule],
})
export class PublishersModule {}
