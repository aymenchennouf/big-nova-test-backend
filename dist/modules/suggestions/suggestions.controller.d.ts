import { SuggestionsService } from './suggestions.service';
import { CreateSuggestionDto } from './dto/create-suggestion.dto';
import { RateSuggestionDto } from './dto/rate-suggestion.dto';
import { Suggestion } from './entities/suggestion.entity';
export declare class SuggestionsController {
    private readonly suggestionsService;
    constructor(suggestionsService: SuggestionsService);
    getSuggestionsForComment(commentId: string): Promise<Suggestion[]>;
    getTopRatedSuggestions(limit?: string): Promise<Suggestion[]>;
    create(createSuggestionDto: CreateSuggestionDto): Promise<Suggestion>;
    rate(id: string, rateDto: RateSuggestionDto): Promise<Suggestion>;
    remove(id: string): Promise<void>;
}
