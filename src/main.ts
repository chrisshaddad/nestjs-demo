import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('Books API')
    .setDescription('Demo API for books, authors, publishers, and genres')
    .setVersion('1.0')
    .build();

  try {
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);
  } catch (err) {
    console.warn('Swagger setup skipped due to error:', err);
  }

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
