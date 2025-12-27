import { Injectable } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { publish } from 'rxjs';

@Injectable()
export class BooksService {
  constructor(private readonly authorsService: AuthorsService) {}
  private books = [
    {
      id: 1,
      title: 'Pride and Prejudice',
      authorId: 1, // Jane Austen
      publishrId: 1, // Penguin Random House
      genresids: [1, 5],
    },
    {
      id: 2,
      title: 'Oliver Twist',
      authorId: 2, // Charles Dickens
      publishrId: 2, // HarperCollins
      genreids: [1, 4],
    },
    {
      id: 3,
      title: 'Adventures of Huckleberry Finn',
      authorId: 3, // Mark Twain
      publisherId: 3, // Macmillan Publishers
      genreids: [1, 3],
    },
    {
      id: 4,
      title: 'Emma',
      authorId: 1, // Jane Austen
      publisherId: 4, // Simon & Schuster
      genreids: [1, 5],
    },
    {
      id: 5,
      title: 'A Tale of Two Cities',
      authorId: 2, // Charles Dickens
      publisherId: 1, // Penguin Random House
      genreids: [1, 4],
    },
  ];

  findAll(includeAuthor = false) {
    console.log('includeAuthor:', includeAuthor);
    if (includeAuthor) {
      console.log('Including authors in the response');
      return this.books.map((book) => ({
        ...book,  
        author: this.authorsService.findOne(book.authorId),
      }));
    }
    return this.books;
  }
  
  findOne(id: number) {
    return this.books.find((book) => book.id === id);
  }

  findByAuthor(authorId: number) {
    return this.books.filter((book) => book.authorId === authorId);
  }

  findbyPublisher(publisherId: number) {
    return this.books.filter((book) => book.publisherId === publisherId);
  }

  create(book: { title: string; authorId: number; publisherId: number; genreids: number[] }) {
    const newBook = {
      id: this.books[this.books.length - 1].id + 1,
      ...book,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, book: { title?: string; authorId?: number }) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      return null;
    }
    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...book,
    };
    return this.books[bookIndex];
  }

  delete(id: number) {
    const bookIndex = this.books.findIndex((book) => book.id === id);
    if (bookIndex === -1) {
      return null;
    }
    const deletedBook = this.books.splice(bookIndex, 1);
    return deletedBook[0];
  }  
  

}
