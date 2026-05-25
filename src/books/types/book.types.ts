export type Book = {
  id: number;
  title: string;
  description: string;
  publishedYear: number;
  authorId: number;
};

export type CreateBookInput = Omit<Book, 'id'>;

export type UpdateBookInput = Partial<CreateBookInput>;
