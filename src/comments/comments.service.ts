import { Injectable } from '@nestjs/common';
import { Comments } from './models/comments.model';
import { CreateCommentInput } from './dto/create-comment.input';

@Injectable()
export class CommentsService {

  private comments: Comments[] = [];
  private id = 1;

  create(comment: CreateCommentInput): Comments {

    const newComment: Comments = {
      id: this.id++,
      text: comment.text,
      postId: comment.postId,
    };

    this.comments.push(newComment);
    return newComment;
  }

  findByPostId(postId: number): Comments[] {
    return this.comments.filter(c => c.postId === postId);
  }

}