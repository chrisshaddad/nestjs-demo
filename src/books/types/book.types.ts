export type Book = {
  id: number;
  title: string;
  description: string;
  publishedYear: number;
  authorId: number;
  publisherId: number;
  genreIds: number[];
};

export type CreateBookInput = Omit<Book, 'id'>;

export type UpdateBookInput = Partial<CreateBookInput>;
