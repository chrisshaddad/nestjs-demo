import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('NestJS Demo API')
    .setDescription('Demo REST API for authors, books, publishers, and genres.')
    .setVersion('1.0')
    .addTag('authors')
    .addTag('books')
    .addTag('publishers')
    .addTag('genres')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);
}
