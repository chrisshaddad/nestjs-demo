import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Put,
} from '@nestjs/common';
import { GenresService } from './genres.service';
import { ApiTags, ApiParam, ApiBody, ApiOperation } from '@nestjs/swagger';

@ApiTags('genres')
@Controller('genres')
export class GenresController {
    constructor(private readonly genresService: GenresService) { }

    @ApiOperation({ summary: 'Get all genres' })
    @Get()
    findAll() {
        return this.genresService.findAll();
    }

    @ApiOperation({ summary: 'Get a genre by ID' })
    @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.findOne(id);
    }

    @ApiOperation({ summary: 'Create a new genre' })
    @ApiBody({ schema: { properties: { name: { type: 'string' } } } })
    @Post()
    create(@Body() body: { name: string }) {
        return this.genresService.create(body.name);
    }

    @ApiOperation({ summary: 'Update an existing genre' })
    @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
    @ApiBody({ schema: { properties: { name: { type: 'string' } } } })
    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() body: { name: string }) {
        return this.genresService.update(id, body.name);
    }

    @ApiOperation({ summary: 'Delete a genre' })
    @ApiParam({ name: 'id', type: Number, description: 'Genre ID' })
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.genresService.delete(id);
    }
}
