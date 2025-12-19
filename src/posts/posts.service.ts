import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post, PostDocument } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<PostDocument>) {}

  // CREATE
  async create(createPostDto: CreatePostDto): Promise<any> {
    // Validation: created_at >= now
    if (createPostDto.created_at) {
      const createdDate = new Date(createPostDto.created_at);
      const now = new Date();
      if (createdDate < now) {
        throw new Error('La date created_at doit être supérieure ou égale à maintenant');
      }
    }

    const createdPost = new this.postModel(createPostDto);
    const savedPost = await createdPost.save();
    return savedPost.toJSON();
  }

  // READ ALL
  async findAll(): Promise<any[]> {
    const posts = await this.postModel.find().exec();
    return posts.map(post => post.toJSON());
  }

  // READ ONE
  async findOne(id: string): Promise<any> {
    const post = await this.postModel.findById(id).exec();
    if (!post) {
      throw new NotFoundException(`Post avec l'ID ${id} non trouvé`);
    }
    return post.toJSON();
  }

  // UPDATE
  async update(id: string, updatePostDto: UpdatePostDto): Promise<any> {
    // Validation: created_at >= now
    if (updatePostDto.created_at) {
      const createdDate = new Date(updatePostDto.created_at);
      const now = new Date();
      if (createdDate < now) {
        throw new Error('La date created_at doit être supérieure ou égale à maintenant');
      }
    }

    const updatedPost = await this.postModel
      .findByIdAndUpdate(id, updatePostDto, { new: true })
      .exec();
    
    if (!updatedPost) {
      throw new NotFoundException(`Post avec l'ID ${id} non trouvé`);
    }
    
    return updatedPost.toJSON();
  }

  // DELETE
  async remove(id: string): Promise<any> {
    const deletedPost = await this.postModel.findByIdAndDelete(id).exec();
    if (!deletedPost) {
      throw new NotFoundException(`Post avec l'ID ${id} non trouvé`);
    }
    return deletedPost.toJSON();
  }

  // Fonction qui regroupe la liste des postes et leur somme
  async getPostsWithCount(): Promise<{ posts: Post[]; total: number }> {
    const posts = await this.findAll();
    const total = posts.length;
    return { posts, total };
  }
}
