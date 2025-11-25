import { Document } from 'mongoose';
export type CommentDocument = Comment & Document;
export declare class Comment {
    _id: string;
    postId: string;
    postTitle: string;
    author: string;
    content: string;
    date: Date;
    isReplied: boolean;
    reply: string;
    createdAt: Date;
    updatedAt: Date;
}
export declare const CommentSchema: import("mongoose").Schema<Comment, import("mongoose").Model<Comment, any, any, any, Document<unknown, any, Comment, any, {}> & Comment & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Comment, Document<unknown, {}, import("mongoose").FlatRecord<Comment>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Comment> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
