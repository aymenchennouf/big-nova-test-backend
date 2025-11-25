import { SuggestionRepository } from './repositories/suggestion.repository';
import { CommentRepository } from '../comments/repositories/comment.repository';
import { Suggestion } from './entities/suggestion.entity';
import { CreateSuggestionDto } from './dto/create-suggestion.dto';
import { RateSuggestionDto } from './dto/rate-suggestion.dto';
export declare class SuggestionsService {
    private readonly suggestionRepository;
    private readonly commentRepository;
    constructor(suggestionRepository: SuggestionRepository, commentRepository: CommentRepository);
    getSuggestionsForComment(commentId: string): Promise<Suggestion[]>;
    createSuggestion(createSuggestionDto: CreateSuggestionDto): Promise<Suggestion>;
    rateSuggestion(id: string, rateDto: RateSuggestionDto): Promise<Suggestion>;
    deleteSuggestion(id: string): Promise<void>;
    getTopRatedSuggestions(limit?: number): Promise<Suggestion[]>;
    private generateSuggestionsForComment;
    private generateContextualResponse;
}
