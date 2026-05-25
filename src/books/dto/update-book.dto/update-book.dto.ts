export class UpdateBookDto { //an update could include one or both attributes
    title?: string;
    authorId?: number;
    publisherId?: number;
    genreIds?: number[];
}
