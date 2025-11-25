import { Model } from 'mongoose';
import { CommentDocument } from '../comments/entities/comment.entity';
import { SuggestionDocument } from '../suggestions/entities/suggestion.entity';
export declare class SeedService {
    private commentModel;
    private suggestionModel;
    constructor(commentModel: Model<CommentDocument>, suggestionModel: Model<SuggestionDocument>);
    seedDatabase(): Promise<void>;
    private generateRandomAuthor;
}
