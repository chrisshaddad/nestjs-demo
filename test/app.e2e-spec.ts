import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Books App (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('AppController', () => {
    it('/ (GET)', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect('Hello World!');
    });
  });

  describe('Authors', () => {
    it('/authors (GET)', async () => {
      const response = await request(app.getHttpServer())
        .get('/authors')
        .expect(200);

      expect(response.body).toHaveProperty('authors');
      expect(response.body.authors.length).toBeGreaterThan(0);
      expect(response.body.authors[0]).toHaveProperty('name');
    });

    it('/authors/:id (GET) with validation', async () => {
      await request(app.getHttpServer()).get('/authors/invalid-id').expect(400); 
    });
  });

  describe('Publishers', () => {
    it('/publishers (GET)', async () => {
      const response = await request(app.getHttpServer())
        .get('/publishers')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('/publishers (POST) and /publishers/:id (GET)', async () => {
      const createResponse = await request(app.getHttpServer())
        .post('/publishers')
        .send({ name: 'O Reilly Media', country: 'United States' })
        .expect(201);

      expect(createResponse.body).toHaveProperty('id');
      const publisherId = createResponse.body.id;

      const getResponse = await request(app.getHttpServer())
        .get(`/publishers/${publisherId}`)
        .expect(200);

      expect(getResponse.body.name).toBe('O Reilly Media');
    });
  });

  describe('Genres', () => {
    it('/genres (GET)', async () => {
      const response = await request(app.getHttpServer())
        .get('/genres')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('Books', () => {
    it('/books (GET)', async () => {
      const response = await request(app.getHttpServer())
        .get('/books')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body[0]).toHaveProperty('authorId');
      expect(response.body[0]).not.toHaveProperty('author');
    });

    it('/books (GET) with includeAuthor=true', async () => {
      const response = await request(app.getHttpServer())
        .get('/books?includeAuthor=true')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body[0]).toHaveProperty('author');
      expect(response.body[0].author).toHaveProperty('name');
      expect(response.body[0].author).toHaveProperty('id');
    });

    it('/books (POST) with valid relation IDs', async () => {
      const newBook = {
        title: 'The Hobbit',
        authorId: 3,
        publisherId: 2, 
        genreIds: [1, 2],
      };

      const response = await request(app.getHttpServer())
        .post('/books')
        .send(newBook)
        .expect(201);

      expect(response.body.title).toBe('The Hobbit');
      expect(response.body).toHaveProperty('id');
    });

    it('/books (POST) validation failure with non-existing authorId', async () => {
      const badBook = {
        title: 'Ghost Book',
        authorId: 999,
        publisherId: 1,
        genreIds: [],
      };

      await request(app.getHttpServer())
        .post('/books')
        .send(badBook)
        .expect(400); 
    });
  });
});
