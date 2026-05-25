import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
    private genres = [
        { id: 1, name: 'Action' },
        { id: 2, name: 'Comedy' },
        { id: 3, name: 'Drama' },
        { id: 4, name: 'Fantasy' },
        { id: 5, name: 'Horror' },
        { id: 6, name: 'Mystery' },
        { id: 7, name: 'Romance' },
        { id: 8, name: 'Thriller' },
        { id: 9, name: 'Self Help' }
    ];

    //get all genres
    findAll() {
        return this.genres;
    }

    //get one genre by id
    findOne(id: number) {
        const genre = this.genres.find(genre => genre.id === id);
        if(!genre){
            throw new NotFoundException("Genre not found!")
        }
        return genre;
    }

    //create genre
    create(name: string) {
        const newGenre = { id: this.genres.length + 1, name };
        this.genres.push(newGenre);
        return newGenre;
    }

    //update genre
    update(id: number, name: string) {
        const genre = this.genres.find(genre => genre.id === id);
        if (genre) {
            genre.name = name;
            return genre;
        }else{
            throw new NotFoundException("Genre not found!")
        }
    }

    //delete genre
    delete(id: number) {
        const genre = this.genres.find(genre => genre.id === id);
        if (genre) {
            this.genres = this.genres.filter(genre => genre.id !== id);
            return genre;
        }else{
            throw new NotFoundException("Genre not found!")
        }
    }
}
