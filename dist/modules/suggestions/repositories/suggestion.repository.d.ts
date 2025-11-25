import { Model } from 'mongoose';
import { Suggestion, SuggestionDocument } from '../entities/suggestion.entity';
export declare class SuggestionRepository {
    private suggestionModel;
    constructor(suggestionModel: Model<SuggestionDocument>);
    findByCommentId(commentId: string): Promise<Suggestion[]>;
    findById(id: string): Promise<Suggestion | null>;
    create(suggestionData: Partial<Suggestion>): Promise<Suggestion>;
    createMany(suggestionsData: Partial<Suggestion>[]): Promise<any[]>;
    rate(id: string, isUpvote: boolean): Promise<Suggestion | null>;
    delete(id: string): Promise<Suggestion | null>;
    deleteByCommentId(commentId: string): Promise<{
        deletedCount?: number;
    }>;
    getTopRatedSuggestions(limit?: number): Promise<Suggestion[]>;
}
