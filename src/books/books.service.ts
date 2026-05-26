import { Injectable, Query } from '@nestjs/common';
import { AuthorsService } from '../authors/authors.service';
import { title } from 'process';
import { NotFoundException } from '@nestjs/common';
import { PublishersService } from '../publishers/publishers.service';
import { GenresService } from '../genres/genres.service';

@Injectable()
export class BooksService {
  private books = [
    // TODO: add some sample books here
    {
      id : 1,
      title : "You are a champion",
      authorId: 1,
      publisherId : 1,
      genreId : [1,2],

    },

    {
      id: 2,
      title : "Lord of the ring",
      authorId: 2,
      publisherId : 2,
      genreId : [1]
    },

    {
      id:3,
      title : "Harry Potter",
      authorId: 3,
      publisherId : 1,
      genreId : [1,3]
    }
  ];

  constructor(private readonly authorsService: AuthorsService,
    private readonly publishersService: PublishersService,
    private readonly genresService : GenresService,
  ) {}
 

  
  findAll(includeAuthor : string)
  {
    if(includeAuthor === 'true')
    {
      return this.books.map((book) =>({
        ...book,
        author :  this.authorsService.findOne(book.authorId)
      }));
        
    }
  
      return this.books
  }

  findOne(id: number)
  {
    const book = this.books.find((book) => book.id === id)

    console.log(book)
    if(!book)
    {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    
    return book;
  }

  create(book : {title : string; authorId : number, publisherId : number, genreId : number[]})
  {

    this.authorsService.findOne(book.authorId)
    this.publishersService.findOne(book.publisherId)
    
    for(const genreId of book.genreId)
    {
      this.genresService.findOne(genreId)
    }
    const newBook = {
      id : this.books[this.books.length - 1].id + 1,
      ...book,
    };

    this.books.push(newBook)
    return newBook
  }

  update(
    id: number , book : {title? : string; authorId?:number, publisherId?:number, genreId: number[]}
  )
  {
    const bookIndex = this.books.findIndex((book) =>book.id === id)

    if(bookIndex === -1)
    {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    console.log(bookIndex)

    this.books[bookIndex] = {
      ...this.books[bookIndex],
      ...book
    }

    return this.books[bookIndex]
  }

  delete(id:number)
  {
    const bookIndex = this.books.findIndex((book) => book.id === id)

    if(bookIndex === -1)
    {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }

    this.books.splice(bookIndex,1)

    return bookIndex

  }
}
