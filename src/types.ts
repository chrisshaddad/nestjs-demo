export type IBook = {
  id: number;
  title: string;
  authorId: number;
  publisherId: number;
  genreIds: number[];
};

export type IAuthor = {
  id: number;
  name: string;
  email: string;
};

export type IGenre = {
  id: number;
  name: string;
};

export type IPublisher = {
  id: number;
  name: string;
};
