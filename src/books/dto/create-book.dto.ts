export class CreateBookDto {
  title!: string;
  authorId!: number;
  publisherId!: number;
  publishedYear?: number;
}
