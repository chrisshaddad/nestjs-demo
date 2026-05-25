import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { CreateBookDto } from './dto/create-book.dto/create-book.dto';

@Injectable()
export class BooksService {
  private books = [
    // TODO: add some sample books here
    {
      id: 1,
      title: 'The Sun is Also a Star',
      authorId: 1,
    },
    {
      id: 2,
      title: 'Let Them Theory',
      authorId: 2,
    },
    {
      id: 3,
      title: 'We Were Liars',
      authorId:3,
    }
  ];

  constructor(private readonly authorsService: AuthorsService) {}

  //add findAll method
  findAll() {
    return this.books;
  }

  //add findOne method
  findOne(id: number) {
    const book = this.books.find(book => book.id === id);

    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    return book;
  }

  //add create method
  create(createBookDto: CreateBookDto) {
    const { title, authorId } = createBookDto;
    const newBook = {
      id: this.books.length + 1,
      title,
      authorId,
    };
    this.books.push(newBook);
    return newBook;
  }
}
