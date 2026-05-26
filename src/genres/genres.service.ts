import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GenresService {
    private genres = [
        {
        id : 1,
        type : "action",
        },

        {
            id: 2,
            type : "drama",
        },

        {
            id : 3, 
            type : "comedy"
        }
    ]


    findAll()
    {
        return this.genres
    }

    findOne(id : number)
    {
        const genre = this.genres.find((g) => g.id === id)

        if(!genre)
        {
            throw new NotFoundException(`Genre with ${id} was not found`)
        }


        return genre;
    }

    create(genre : {type : string})
    {
        const newGenre = {

            id : this.genres[this.genres.length - 1].id + 1, 
            ...genre

        } ;

        this.genres.push(newGenre)

        return newGenre



    }

    update(id : number, genre : {type? : string})
    {
        const genreIndex = this.genres.findIndex((g) => g.id === id)

        if(genreIndex == -1)
        {
            throw new NotFoundException(`Genre with ${id} was not found`)
        }

        this.genres[genreIndex] = {
            ...this.genres[genreIndex],
            ...genre
        }

        return this.genres[genreIndex];

    }

    delete(id : number)
    {
         const genreIndex = this.genres.findIndex((g) => g.id === id)

        if(genreIndex == -1)
        {
            throw new NotFoundException(`Genre with ${id} was not found`)
        }

        this.genres.splice(genreIndex,1)

        return 'deleted successfully'
    }
}
