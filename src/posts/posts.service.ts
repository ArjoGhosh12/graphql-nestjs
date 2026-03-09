import { Injectable } from '@nestjs/common';
import { Post } from './models/post.model';
import { CreatePostInput } from './dto/create-post.input';

@Injectable()
export class PostsService {

  private posts: Post[] = [];
  private id = 1;

  findAll(): Post[] {
    return this.posts;
  }

  findOne(id: number): Post | undefined {
    return this.posts.find(p => p.id === id);
  }

  create(post: CreatePostInput): Post {

    const newPost: Post = {
      id: this.id++,
      title: post.title,
      content: post.content,
    };

    this.posts.push(newPost);
    return newPost;
  }

}