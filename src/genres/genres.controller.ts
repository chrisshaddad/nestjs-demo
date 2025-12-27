import { Controller,Get,Post,Param,Body, ParseIntPipe } from '@nestjs/common';
import { GenresService } from './genres.service';
import { ApiBody, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
    constructor(private readonly genresService: GenresService) { }

    @Get()
    @ApiOperation({ summary: 'Retrieve all genres' })
    @ApiQuery({ name: 'includeBooks', required: false, type: Boolean, description: 'Include books of the genres' })
    findAll() {
        return { genres: this.genresService.findAll() };
    }

    @Get('/:id')
    @ApiOperation({ summary: 'Retrieve a genre by ID' })
    @ApiQuery({ name: 'id', required: true, type: Number, description: 'The ID of the genre' })
    findOne(@Param('id',ParseIntPipe) id: string) {
        return this.genresService.findOne(+id);
    }

    @Post('/byids')
    @ApiOperation({ summary: 'Retrieve genres by a list of IDs' })
    @ApiBody({ schema: { example: [1, 2, 3] } })
    findByIds(@Body() ids: number[]) {
        return this.genresService.findByIds(ids);
    }
}
