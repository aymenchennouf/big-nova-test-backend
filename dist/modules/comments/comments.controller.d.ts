import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';
import { Comment } from './entities/comment.entity';
export declare class CommentsController {
    private readonly commentsService;
    constructor(commentsService: CommentsService);
    findAll(queryDto: QueryCommentsDto): Promise<{
        comments: Comment[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    getStats(): Promise<{
        total: number;
        replied: number;
        pending: number;
    }>;
    getUnrepliedComments(limit?: string): Promise<{
        comments: Comment[];
        total: number;
        page: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<Comment>;
    create(createCommentDto: CreateCommentDto): Promise<Comment>;
    reply(id: string, replyDto: ReplyCommentDto): Promise<Comment>;
    remove(id: string): Promise<void>;
}
