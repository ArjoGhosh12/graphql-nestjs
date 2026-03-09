import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class Comments {

  @Field(() => Int)
  id: number;

  @Field()
  text: string;

  @Field(() => Int)
  postId: number;

}