import { Injectable, NotFoundException } from '@nestjs/common';
import { CommentRepository, CommentFilters, CommentSortOptions, PaginationOptions } from './repositories/comment.repository';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';

@Injectable()
export class CommentsService {
  constructor(private readonly commentRepository: CommentRepository) {}

  async findAll(queryDto: QueryCommentsDto) {
    const filters: CommentFilters = {
      postId: queryDto.postId,
      isReplied: queryDto.isReplied,
      search: queryDto.search,
    };

    const sort: CommentSortOptions = {
      field: queryDto.sortBy || 'createdAt',
      direction: queryDto.sortDirection || 'desc',
    };

    const pagination: PaginationOptions = {
      page: queryDto.page || 1,
      limit: queryDto.limit || 10,
    };

    return this.commentRepository.findAll(filters, sort, pagination);
  }

  async findById(id: string): Promise<Comment> {
    const comment = await this.commentRepository.findById(id);
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
    return comment;
  }

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    const commentData = {
      ...createCommentDto,
      date: createCommentDto.date ? new Date(createCommentDto.date) : new Date(),
      isReplied: false,
      reply: undefined,
    };
    return this.commentRepository.create(commentData);
  }

  async reply(id: string, replyDto: ReplyCommentDto): Promise<Comment> {
    const comment = await this.commentRepository.findById(id);
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }

    const updatedComment = await this.commentRepository.markAsReplied(id, replyDto.reply);
    if (!updatedComment) {
      throw new NotFoundException(`Failed to update comment with ID ${id}`);
    }
    return updatedComment;
  }

  async remove(id: string): Promise<void> {
    const comment = await this.commentRepository.delete(id);
    if (!comment) {
      throw new NotFoundException(`Comment with ID ${id} not found`);
    }
  }

  async getStats() {
    return this.commentRepository.getStats();
  }

  async getUnrepliedComments(limit: number = 10) {
    const filters: CommentFilters = { isReplied: false };
    const sort: CommentSortOptions = { field: 'createdAt', direction: 'asc' };
    const pagination: PaginationOptions = { page: 1, limit };

    return this.commentRepository.findAll(filters, sort, pagination);
  }
}