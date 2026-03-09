import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { Post } from './models/post.model';
import { PostsService } from './posts.service';
import { CommentsService } from '../comments/comments.service';
import { CreatePostInput } from './dto/create-post.input';

@Resolver(() => Post)
export class PostsResolver {

  constructor(
    private postsService: PostsService,
    private commentsService: CommentsService,
  ) {}

  @Query(() => [Post])
  posts() {
    return this.postsService.findAll();
  }

  @Query(() => Post)
  post(@Args('id', { type: () => Int }) id: number) {
    return this.postsService.findOne(id);
  }

  @Mutation(() => Post)
  createPost(@Args('data') data: CreatePostInput) {
    return this.postsService.create(data);
  }

  @ResolveField()
  comments(@Parent() post: Post) {
    return this.commentsService.findByPostId(post.id);
  }

}