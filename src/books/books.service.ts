import { Injectable, NotFoundException } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { CreateBookDto } from './dto/create-book.dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto/update-book.dto';
import { PublishersService } from 'src/publishers/publishers.service';

@Injectable()
export class BooksService {
  private books = [
    // TODO: add some sample books here
    {
      id: 1,
      title: 'The Sun is Also a Star',
      authorId: 1,
      publisherId: 1,
    },
    {
      id: 2,
      title: 'Let Them Theory',
      authorId: 2,
      publisherId: 1,
    },
    {
      id: 3,
      title: 'We Were Liars',
      authorId:3,
      publisherId: 2,
    }
  ];

  constructor(private readonly authorsService: AuthorsService, private readonly publishersService: PublishersService) {}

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
    const { title, authorId, publisherId } = createBookDto;
    const newBook = {
      id: this.books.length + 1,
      title,
      authorId,
      publisherId,
    };
    //validate author and publisher exist
    this.authorsService.findOne(authorId);
    this.publishersService.findOne(publisherId);

    this.books.push(newBook);
    return newBook;
  }

  //add update method
  update(id: number, updateBookDto: UpdateBookDto) {
    const book = this.findOne(id); //find the book

    if (updateBookDto.authorId) {
      this.authorsService.findOne(updateBookDto.authorId);
    }

    if (updateBookDto.publisherId) {
      this.publishersService.findOne(updateBookDto.publisherId);
    }

    const updatedBook = { ...book, ...updateBookDto };

    const index = this.books.findIndex(book => book.id === id);
   
    this.books[index] = updatedBook;

    return updatedBook;
  }

  //add delete method
  delete(id: number) {
    const index = this.books.findIndex(book => book.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    const book = this.books[index];
    this.books.splice(index, 1);
    return book;
  }
}
