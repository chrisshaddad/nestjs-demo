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
import { CreatePublisherDto } from './dto/create-publisher.dto';
import { UpdatePublisherDto } from './dto/update-publisher.dto';
import { PublishersService } from './publishers.service';

@ApiTags('publishers')
@Controller('publishers')
export class PublishersController {
  constructor(private readonly publishersService: PublishersService) {}

  @Get()
  @ApiOkResponse({ description: 'Returns all publishers.' })
  findAll() {
    return this.publishersService.findAll();
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Returns one publisher.' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ description: 'Creates a publisher.' })
  create(@Body() publisher: CreatePublisherDto) {
    return this.publishersService.create(publisher);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Updates a publisher.' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() publisherUpdate: UpdatePublisherDto,
  ) {
    return this.publishersService.update(id, publisherUpdate);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Deletes a publisher.' })
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.publishersService.delete(id);
  }
}
