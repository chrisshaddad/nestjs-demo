import { Module } from '@nestjs/common';
import { PublishersController } from './publishers.controller';
import { PublishersService } from './publishers.service';

@Module({
  providers: [PublishersService],
  controllers: [PublishersController],
  // Exporting PublishersService lets other modules (e.g. BooksModule)
  // inject it after importing this module.
  exports: [PublishersService],
})
export class PublishersModule {}
