import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Suggestion, SuggestionDocument } from '../entities/suggestion.entity';

@Injectable()
export class SuggestionRepository {
  constructor(
    @InjectModel(Suggestion.name) private suggestionModel: Model<SuggestionDocument>,
  ) {}

  async findByCommentId(commentId: string): Promise<Suggestion[]> {
    return this.suggestionModel
      .find({ commentId })
      .sort({ upvotes: -1, createdAt: -1 })
      .limit(3)
      .exec();
  }

  async findById(id: string): Promise<Suggestion | null> {
    return this.suggestionModel.findById(id).exec();
  }

  async create(suggestionData: Partial<Suggestion>): Promise<Suggestion> {
    const suggestion = new this.suggestionModel(suggestionData);
    return suggestion.save();
  }

  async createMany(suggestionsData: Partial<Suggestion>[]): Promise<any[]> {
    return this.suggestionModel.insertMany(suggestionsData);
  }

  async rate(id: string, isUpvote: boolean): Promise<Suggestion | null> {
    const updateData = isUpvote 
      ? { $inc: { upvotes: 1 } }
      : { $inc: { downvotes: 1 } };

    return this.suggestionModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async delete(id: string): Promise<Suggestion | null> {
    return this.suggestionModel.findByIdAndDelete(id).exec();
  }

  async deleteByCommentId(commentId: string): Promise<{ deletedCount?: number }> {
    return this.suggestionModel.deleteMany({ commentId }).exec();
  }

  async getTopRatedSuggestions(limit: number = 10): Promise<Suggestion[]> {
    return this.suggestionModel
      .find()
      .sort({ upvotes: -1, downvotes: 1 })
      .limit(limit)
      .exec();
  }
}