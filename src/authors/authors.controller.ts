import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
} from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { ApiBody, ApiOperation, ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Get()
  @ApiOperation({ summary: 'Retrieve all authors' })
  @ApiQuery({ name: 'includeBooks', required: false, type: Boolean, description: 'Include books written by the authors' })
  findAll() {
    return { authors: this.authorsService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve an author by ID' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the author' })
  findOne(@Param('id',ParseIntPipe) id: string) {
    return this.authorsService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new author' })
  @ApiBody({ schema: { example: { name: 'Author Name', email: 'author@example.com' } } })
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an existing author' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the author to update' })
  @ApiBody({ schema: { example: { name: 'Updated Name', email: 'updated@example.com' } } })
  update(
    @Param('id',ParseIntPipe) id: string,
    @Body() authorUpdate: { name?: string; email?: string },
  ) {
    return this.authorsService.update(+id, authorUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an author' })
  @ApiParam({ name: 'id', type: Number, description: 'The ID of the author to delete' })
  delete(@Param('id',ParseIntPipe) id: string) {
    return this.authorsService.delete(+id);
  }
}
