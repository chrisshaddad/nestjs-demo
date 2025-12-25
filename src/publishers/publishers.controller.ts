import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiTags, ApiBody, ApiParam, ApiOperation } from '@nestjs/swagger';
import { PublishersService } from './publishers.service';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  // ---------- GET /publishers ----------
  @ApiOperation({ summary: 'Get all publishers' })
  @Get()
  findAll() {
    return this.publishersService.findAll();
  }

  // ---------- GET /publishers/:id ----------
  @ApiOperation({ summary: 'Get a single publisher by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Publisher ID',
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  // ---------- POST /publishers ----------
  @ApiOperation({ summary: 'Create a new publisher' })
  @ApiBody({
    schema: {
      type: 'object',
      required: ['name', 'email'],
      properties: {
        name: {
          type: 'string',
          example: 'Penguin Books',
        },
        email: {
          type: 'string',
          example: 'contact@penguin.com',
        },
      },
    },
  })
  @Post()
  create(
    @Body()
    publisher: {
      name: string;
      email: string;
    },
  ) {
    return this.publishersService.create(publisher);
  }

  // ---------- PATCH /publishers/:id ----------
  @ApiOperation({ summary: 'Update an existing publisher' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Publisher ID',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          example: 'Penguin Books (Updated)',
        },
        email: {
          type: 'string',
          example: 'updated@penguin.com',
        },
      },
    },
  })
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    publisher: {
      name?: string;
      email?: string;
    },
  ) {
    return this.publishersService.update(id, publisher);
  }

  // ---------- DELETE /publishers/:id ----------
  @ApiOperation({ summary: 'Delete a publisher by ID' })
  @ApiParam({
    name: 'id',
    type: Number,
    description: 'Publisher ID',
  })
  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
