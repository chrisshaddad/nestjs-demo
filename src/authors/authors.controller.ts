import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiTags,
  ApiQuery,
  ApiBody,
  ApiParam,
  ApiOperation,
} from '@nestjs/swagger';
import { AuthorsService } from './authors.service';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @ApiOperation({ summary: 'Get all authors' })
  @Get()
  findAll() {
    return { authors: this.authorsService.findAll() };
  }

  @ApiOperation({ summary: 'Get a single author by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Author ID',
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.authorsService.findOne(id);
  }

  @ApiOperation({ summary: 'Create a new author' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name', 'email'],
      properties: {
        name: {
          type: 'string',
          example: 'Jane Austen',
        },
        email: {
          type: 'string',
          example: 'jane.austen@example.com',
        },
      },
    },
  })
  @Post()
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @ApiOperation({ summary: 'Update an existing author' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Author ID',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          example: 'Jane Austen (Updated)',
        },
        email: {
          type: 'string',
          example: 'jane.updated@example.com',
        },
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

  @ApiOperation({ summary: 'Delete an author by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Author ID',
  })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}
