import { Injectable } from '@nestjs/common';

@Injectable()
export class PublishersService {
    private publishers = [
        { id: 1, name: 'Penguin Books' },
        { id: 2, name: 'HarperCollins' },
    ];

    findAll() {
        return this.publishers;
    }
    
}

