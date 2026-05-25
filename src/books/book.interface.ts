import { Author } from '../authors/author.interface';

export interface Book {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  genreIds: number[];
}

export type BookWithAuthor = Book & {
  author: Author;
};
