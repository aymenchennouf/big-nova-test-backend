import { CommentRepository } from './repositories/comment.repository';
import { Comment } from './entities/comment.entity';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';
export declare class CommentsService {
    private readonly commentRepository;
    constructor(commentRepository: CommentRepository);
    findAll(queryDto: QueryCommentsDto): Promise<{
        comments: Comment[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findById(id: string): Promise<Comment>;
    create(createCommentDto: CreateCommentDto): Promise<Comment>;
    reply(id: string, replyDto: ReplyCommentDto): Promise<Comment>;
    remove(id: string): Promise<void>;
    getStats(): Promise<{
        total: number;
        replied: number;
        pending: number;
    }>;
    getUnrepliedComments(limit?: number): Promise<{
        comments: Comment[];
        total: number;
        page: number;
        totalPages: number;
    }>;
}
