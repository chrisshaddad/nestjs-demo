import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { ApiBody, ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) { }

  @ApiOperation({ summary: 'Get all authors' })
  @Get()
  findAll() {
    return { authors: this.authorsService.findAll() };
  }

  @ApiOperation({ summary: 'Get an author by ID' })
  @ApiParam({ name: 'id', type: 'number', description: 'Author ID' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authorsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a new author' })
  @ApiBody({
    schema: {
      example: {
        name: 'George Orwell',
        email: 'george@books.com',
      },
    },
  })
  @Post()
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @ApiOperation({ summary: 'Update an existing author' })
  @ApiParam({ name: 'id', type: Number, description: 'Author ID' })
  @ApiBody({
    schema: {
      example: {
        name: 'Updated Name',
        email: 'updated@email.com',
      },
    },
  })
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() authorUpdate: { name?: string; email?: string },
  ) {
    return this.authorsService.update(+id, authorUpdate);
  }

  @ApiOperation({ summary: 'Delete an author' })
  @ApiParam({ name: 'id', type: Number, description: 'Author ID' })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}
