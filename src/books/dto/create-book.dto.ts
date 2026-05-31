export class CreateBookDto {
  title!: string;
  authorId!: number;
  publisherId!: number;
  genreIds?: number[];
  publishedYear?: number;
}
