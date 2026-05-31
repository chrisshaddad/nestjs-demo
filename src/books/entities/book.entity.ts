export class Book {
  id!: number;
  title!: string;
  authorId!: number;
  publisherId!: number;
  genreIds?: number[];
  publishedYear?: number;
}
