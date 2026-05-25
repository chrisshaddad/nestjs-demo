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
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Get()
  @ApiOperation({ summary: 'Return all authors' })
  findAll() {
    return { authors: this.authorsService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Return an author by ID' })
  findOne(@Param('id') id: string) {
    return this.authorsService.findOne(+id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new author' })
  create(@Body() author: { name: string; email: string }) {
    return this.authorsService.create(author);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an author' })
  update(
    @Param('id') id: string,
    @Body() authorUpdate: { name?: string; email?: string },
  ) {
    return this.authorsService.update(+id, authorUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an author' })
  delete(@Param('id') id: string) {
    return this.authorsService.delete(+id);
  }
}
