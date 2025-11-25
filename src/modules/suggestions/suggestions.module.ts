import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SuggestionsService } from './suggestions.service';
import { SuggestionsController } from './suggestions.controller';
import { SuggestionRepository } from './repositories/suggestion.repository';
import { Suggestion, SuggestionSchema } from './entities/suggestion.entity';
import { CommentsModule } from '../comments/comments.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Suggestion.name, schema: SuggestionSchema }]),
    CommentsModule,
  ],
  controllers: [SuggestionsController],
  providers: [SuggestionsService, SuggestionRepository],
  exports: [SuggestionsService, SuggestionRepository],
})
export class SuggestionsModule {}