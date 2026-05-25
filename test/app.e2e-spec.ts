import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { setupSwagger } from './../src/swagger';

interface AuthorResponse {
  id: number;
  name: string;
  email: string;
}

interface BookResponse {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  genreIds: number[];
  author?: AuthorResponse;
}

interface NamedResponse {
  id: number;
  name: string;
}

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let server: App;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    setupSwagger(app);
    await app.init();
    server = app.getHttpServer() as App;
  });

  afterEach(async () => {
    await app.close();
  });

  it('/ (GET)', () => {
    return request(server).get('/').expect(200).expect('Hello World!');
  });

  it('/books (GET) returns seeded books', () => {
    return request(server)
      .get('/books')
      .expect(200)
      .expect((response) => {
        const books = response.body as BookResponse[];
        expect(books).toEqual(
          expect.arrayContaining([
            expect.objectContaining({
              id: 1,
              title: 'Pride and Prejudice',
              authorId: 1,
              publisherId: 1,
              genreIds: [1],
            }),
          ]),
        );
      });
  });

  it('/books?includeAuthor=true (GET) includes author details', () => {
    return request(server)
      .get('/books?includeAuthor=true')
      .expect(200)
      .expect((response) => {
        const books = response.body as BookResponse[];
        expect(books[0]).toMatchObject({
          id: 1,
          title: 'Pride and Prejudice',
          author: {
            id: 1,
            name: 'Jane Austen',
            email: 'jane.austen@example.com',
          },
        });
      });
  });

  it('/books (POST/PATCH/DELETE) supports book CRUD', async () => {
    const created = await request(server)
      .post('/books')
      .send({
        title: 'Great Expectations',
        authorId: 2,
        publisherId: 2,
        genreIds: [1],
      })
      .expect(201);
    const createdBook = created.body as BookResponse;

    expect(createdBook).toMatchObject({
      id: 3,
      title: 'Great Expectations',
      authorId: 2,
    });

    await request(server)
      .patch(`/books/${createdBook.id}`)
      .send({ title: 'Updated Great Expectations' })
      .expect(200)
      .expect((response) => {
        const updatedBook = response.body as BookResponse;
        expect(updatedBook.title).toBe('Updated Great Expectations');
      });

    await request(server)
      .delete(`/books/${createdBook.id}`)
      .expect(200)
      .expect((response) => {
        expect(response.text).toBe('2');
      });
  });

  it('/books/:id validates integer params', () => {
    return request(server).get('/books/not-a-number').expect(400);
  });

  it('/books (POST) rejects missing relationships', () => {
    return request(server)
      .post('/books')
      .send({
        title: 'Invalid Book',
        authorId: 999,
        publisherId: 1,
        genreIds: [1],
      })
      .expect(404);
  });

  it('/publishers (POST/PATCH/DELETE) supports publisher CRUD', async () => {
    const created = await request(server)
      .post('/publishers')
      .send({ name: 'New Publisher' })
      .expect(201);
    const createdPublisher = created.body as NamedResponse;

    expect(createdPublisher).toEqual({ id: 3, name: 'New Publisher' });

    await request(server)
      .patch(`/publishers/${createdPublisher.id}`)
      .send({ name: 'Updated Publisher' })
      .expect(200)
      .expect((response) => {
        const updatedPublisher = response.body as NamedResponse;
        expect(updatedPublisher.name).toBe('Updated Publisher');
      });

    await request(server)
      .delete(`/publishers/${createdPublisher.id}`)
      .expect(200);
  });

  it('/genres (POST/PATCH/DELETE) supports genre CRUD', async () => {
    const created = await request(server)
      .post('/genres')
      .send({ name: 'Drama' })
      .expect(201);
    const createdGenre = created.body as NamedResponse;

    expect(createdGenre).toEqual({ id: 4, name: 'Drama' });

    await request(server)
      .patch(`/genres/${createdGenre.id}`)
      .send({ name: 'Modern Drama' })
      .expect(200)
      .expect((response) => {
        const updatedGenre = response.body as NamedResponse;
        expect(updatedGenre.name).toBe('Modern Drama');
      });

    await request(server).delete(`/genres/${createdGenre.id}`).expect(200);
  });

  it('/api (GET) serves Swagger docs', () => {
    return request(server).get('/api').expect(200);
  });
});
