import {
  ApiBody,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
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
import { PublishersService } from './publishers.service';
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOperation({ summary: 'List publishers' })
  findAll() {
    return { publishers: this.publishersService.findAll() };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get publisher by id' })
  @ApiParam({ name: 'id', type: Number })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create publisher' })
  @ApiBody({ type: CreatePublisherDto })
  create(@Body() publisher: CreatePublisherDto) {
    return this.publishersService.create(publisher);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update publisher (partial)' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: UpdatePublisherDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() publisherUpdate: UpdatePublisherDto,
  ) {
    return this.publishersService.update(id, publisherUpdate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete publisher by id' })
  @ApiParam({ name: 'id', type: Number })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
