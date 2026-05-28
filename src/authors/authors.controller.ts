import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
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
  @ApiParam({ name: 'id', type: Number })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authorsService.findOne(+id);
  }

  @ApiOperation({ summary: 'Create a new author' })
  @Post()
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @ApiOperation({ summary: 'Update an author' })
  @ApiParam({ name: 'id', type: Number })
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() authorUpdate: { name?: string; email?: string },
  ) {
    return this.authorsService.update(+id, authorUpdate);
  }

  @ApiOperation({ summary: 'Delete an author' })
  @ApiParam({ name: 'id', type: Number })
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}
