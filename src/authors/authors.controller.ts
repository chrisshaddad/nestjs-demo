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
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';

@ApiTags('authors')
@Controller('authors')
export class AuthorsController {
  constructor(private readonly authorsService: AuthorsService) {}

  @Get()
  @ApiOkResponse({ description: 'Returns all authors.' })
  findAll() {
    return this.authorsService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Returns one author.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.authorsService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Creates an author.' })
  create(@Body() author: CreateAuthorDto) {
    return this.authorsService.create(author);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Updates an author.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() authorUpdate: UpdateAuthorDto,
  ) {
    return this.authorsService.update(id, authorUpdate);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Deletes an author.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.authorsService.delete(id);
  }
}
