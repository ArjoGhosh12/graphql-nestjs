import { Module } from '@nestjs/common';
import { PostsService } from './posts.service';
import { PostsResolver } from './posts.resolver';
import { CommentsModule } from '../comments/comments.module';

@Module({
  imports: [CommentsModule],  // ⭐ IMPORTANT
  providers: [PostsService, PostsResolver],
})
export class PostsModule {}