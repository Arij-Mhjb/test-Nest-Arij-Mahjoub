import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { StatusFilterInterceptor } from './interceptors/status-filter.interceptor';

@Controller('posts')
@UseInterceptors(StatusFilterInterceptor)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  // CREATE - POST /posts
  @Post()
  create(@Body(new ValidationPipe()) createPostDto: CreatePostDto) {
    return this.postsService.create(createPostDto);
  }

  // READ ALL - GET /posts
  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  // GET /posts/summary - Liste des posts avec leur somme
  @Get('summary')
  getPostsWithCount() {
    return this.postsService.getPostsWithCount();
  }

  // READ ONE - GET /posts/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(id);
  }

  // UPDATE - PATCH /posts/:id
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(new ValidationPipe()) updatePostDto: UpdatePostDto,
  ) {
    return this.postsService.update(id, updatePostDto);
  }

  // DELETE - DELETE /posts/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(id);
  }
}
