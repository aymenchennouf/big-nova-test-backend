import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SeedService } from './seed.service';
import { Comment, CommentSchema } from '../comments/entities/comment.entity';
import { Suggestion, SuggestionSchema } from '../suggestions/entities/suggestion.entity';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('database.uri'),
        connectTimeoutMS: 60000,
        socketTimeoutMS: 60000,
        serverSelectionTimeoutMS: 60000,
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([
      { name: Comment.name, schema: CommentSchema },
      { name: Suggestion.name, schema: SuggestionSchema },
    ]),
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class DatabaseModule {}