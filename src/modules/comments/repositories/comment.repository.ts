import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery } from 'mongoose';
import { Comment, CommentDocument } from '../entities/comment.entity';

export interface CommentFilters {
  postId?: string;
  isReplied?: boolean;
  search?: string;
}

export interface CommentSortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

export interface PaginationOptions {
  page: number;
  limit: number;
}

@Injectable()
export class CommentRepository {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
  ) {}

  async findAll(
    filters: CommentFilters = {},
    sort: CommentSortOptions = { field: 'createdAt', direction: 'desc' },
    pagination: PaginationOptions = { page: 1, limit: 10 }
  ): Promise<{ comments: Comment[]; total: number; page: number; totalPages: number }> {
    const query: FilterQuery<CommentDocument> = {};

    // Apply filters
    if (filters.postId) {
      query.postId = filters.postId;
    }

    if (filters.isReplied !== undefined) {
      query.isReplied = filters.isReplied;
    }

    if (filters.search) {
      query.$or = [
        { content: { $regex: filters.search, $options: 'i' } },
        { author: { $regex: filters.search, $options: 'i' } },
        { postTitle: { $regex: filters.search, $options: 'i' } },
        { reply: { $regex: filters.search, $options: 'i' } }
      ];
    }

    const sortObj: Record<string, 1 | -1> = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
    const skip = (pagination.page - 1) * pagination.limit;

    const [comments, total] = await Promise.all([
      this.commentModel.find(query).sort(sortObj).skip(skip).limit(pagination.limit).exec(),
      this.commentModel.countDocuments(query).exec(),
    ]);

    const totalPages = Math.ceil(total / pagination.limit);

    return {
      comments,
      total,
      page: pagination.page,
      totalPages,
    };
  }

  async findById(id: string): Promise<Comment | null> {
    return this.commentModel.findById(id).exec();
  }

  async create(commentData: Partial<Comment>): Promise<Comment> {
    const comment = new this.commentModel(commentData);
    return comment.save();
  }

  async update(id: string, updateData: Partial<Comment>): Promise<Comment | null> {
    return this.commentModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  async delete(id: string): Promise<Comment | null> {
    return this.commentModel.findByIdAndDelete(id).exec();
  }

  async markAsReplied(id: string, reply: string): Promise<Comment | null> {
    return this.commentModel.findByIdAndUpdate(
      id,
      { isReplied: true, reply, updatedAt: new Date() },
      { new: true }
    ).exec();
  }

  async getStats(): Promise<{ total: number; replied: number; pending: number }> {
    const [total, replied] = await Promise.all([
      this.commentModel.countDocuments().exec(),
      this.commentModel.countDocuments({ isReplied: true }).exec(),
    ]);

    return {
      total,
      replied,
      pending: total - replied,
    };
  }
}