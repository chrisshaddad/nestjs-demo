import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Put,
} from '@nestjs/common';
import { PublishersService } from './publishers.service';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
    constructor(private readonly publishersService: PublishersService) { }

    @ApiOperation({ summary: 'Get all publishers' })
    @Get()
    findAll() {
        return this.publishersService.findAll();
    }

    @ApiOperation({ summary: 'Get publisher by id' })
    @ApiParam({ name: 'id', type: Number })
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.publishersService.findOne(id);
    }

    @ApiOperation({ summary: 'Create publisher' })
    @ApiBody({
        schema: {
            example: { name: 'OReilly' },
        },
    })
    @Post()
    create(@Body() body: { name: string }) {
        return this.publishersService.create(body.name);
    }

    @ApiOperation({ summary: 'Update publisher' })
    @ApiParam({ name: 'id', type: Number })
    @ApiBody({
        schema: {
            example: { name: 'Penguin Updated' },
        },
    })
    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() body: { name: string }) {
        return this.publishersService.update(id, body.name);
    }

    @ApiOperation({ summary: 'Delete publisher' })
    @ApiParam({ name: 'id', type: Number })
    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.publishersService.delete(id);
    }
}
