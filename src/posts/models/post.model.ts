import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Comments } from '../../comments/models/comments.model';

@ObjectType()
export class Post {

  @Field(() => Int)
  id: number;

  @Field()
  title: string;

  @Field()
  content: string;

  @Field(() => [Comments], { nullable: true })
  comments?: Comments[];

}