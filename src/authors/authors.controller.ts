import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { Author } from './entities/author.entity';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new author' })
  @ApiResponse({
    status: 201,
    description: 'The author has been successfully created.',
    type: Author,
  })
  create(@Body() createAuthorDto: CreateAuthorDto): Author {
    return this.authorsService.create(createAuthorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all authors' })
  @ApiResponse({
    status: 200,
    description: 'Return all authors.',
    type: [Author],
  })
  findAll(): { authors: Author[] } {
    return { authors: this.authorsService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an author by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the author to retrieve',
  })
  @ApiResponse({ status: 200, description: 'Return the author.', type: Author })
  @ApiResponse({ status: 404, description: 'Author not found.' })
  findOne(@Param('id', ParseIntPipe) id: number): Author {
    return this.authorsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an author by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the author to update',
  })
  @ApiResponse({
    status: 200,
    description: 'The author has been successfully updated.',
    type: Author,
  })
  @ApiResponse({ status: 404, description: 'Author not found.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateAuthorDto: UpdateAuthorDto,
  ): Author {
    return this.authorsService.update(id, updateAuthorDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an author by ID' })
  @ApiParam({
    name: 'id',
    type: 'integer',
    description: 'The ID of the author to delete',
  })
  @ApiResponse({
    status: 204,
    description: 'The author has been successfully deleted.',
  })
  @ApiResponse({ status: 404, description: 'Author not found.' })
  delete(@Param('id', ParseIntPipe) id: number): void {
    this.authorsService.delete(id);
  }
}
