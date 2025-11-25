import { Model } from 'mongoose';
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
export declare class CommentRepository {
    private commentModel;
    constructor(commentModel: Model<CommentDocument>);
    findAll(filters?: CommentFilters, sort?: CommentSortOptions, pagination?: PaginationOptions): Promise<{
        comments: Comment[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<Comment | null>;
    create(commentData: Partial<Comment>): Promise<Comment>;
    update(id: string, updateData: Partial<Comment>): Promise<Comment | null>;
    delete(id: string): Promise<Comment | null>;
    markAsReplied(id: string, reply: string): Promise<Comment | null>;
    getStats(): Promise<{
        total: number;
        replied: number;
        pending: number;
    }>;
}
