import { Injectable, NotFoundException } from '@nestjs/common';
import { Author } from './entities/author.entity';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';

@Injectable()
export class AuthorsService {
  private authors: Author[] = [
    {
      id: 1,
      name: 'Jane Austen',
      email: 'jane.austen@example.com',
    },
    {
      id: 2,
      name: 'Charles Dickens',
      email: 'charles.dickens@example.com',
    },
    {
      id: 3,
      name: 'Mark Twain',
      email: 'mark.twain@example.com',
    },
  ];

  findAll(): Author[] {
    return this.authors;
  }

  findOne(id: number): Author {
    const author = this.authors.find((author) => author.id === id);
    if (!author) {
      throw new NotFoundException(`Author with ID ${id} not found`);
    }
    return author;
  }

  create(createAuthorDto: CreateAuthorDto): Author {
    const nextId =
      this.authors.length > 0
        ? Math.max(...this.authors.map((a) => a.id)) + 1
        : 1;

    const newAuthor: Author = {
      id: nextId,
      ...createAuthorDto,
    };
    this.authors.push(newAuthor);
    return newAuthor;
  }

  update(id: number, updateAuthorDto: UpdateAuthorDto): Author {
    const authorIndex = this.authors.findIndex((author) => author.id === id);

    if (authorIndex === -1) {
      throw new NotFoundException(`Author with ID ${id} not found`);
    }
    this.authors[authorIndex] = {
      ...this.authors[authorIndex],
      ...updateAuthorDto,
    };
    return this.authors[authorIndex];
  }

  delete(id: number): void {
    const authorIndex = this.authors.findIndex((author) => author.id === id);
    if (authorIndex === -1) {
      throw new NotFoundException(`Author with ID ${id} not found`);
    }
    this.authors.splice(authorIndex, 1);
  }
}
