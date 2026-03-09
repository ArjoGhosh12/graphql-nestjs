import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { Comments } from './models/comments.model';
import { CommentsService } from './comments.service';
import { CreateCommentInput } from './dto/create-comment.input';

@Resolver(() => Comments)
export class CommentsResolver {

  constructor(private commentsService: CommentsService) {}

  @Mutation(() => Comments)
  createComment(@Args('data') data: CreateCommentInput) {
    return this.commentsService.create(data);
  }

}