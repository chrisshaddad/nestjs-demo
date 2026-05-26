import { Injectable } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';


@Injectable()
export class PublishersService {
    private publishers = [
        {
            id : 1,
            name : "Mohamad",
        },

        {
            id : 2,
            name : "Ali"
        }
    ]


    findAll()
    {
        return this.publishers
    }

    findOne(id : number)
    {
        const publisher = this.publishers.find((p) =>p.id === id)

        if(!publisher)
        {
            throw new NotFoundException(`Publisher with ID ${id} not found`);
        }

        return publisher;
    } 


    create(publisher : {name : string} )
    {
        const newPublisher = {
            id : this.publishers[this.publishers.length - 1].id + 1,
             ...publisher
        }

        this.publishers.push(newPublisher)
        return newPublisher
    }
}
