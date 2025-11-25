import { Document } from 'mongoose';
export type SuggestionDocument = Suggestion & Document;
export declare class Suggestion {
    _id: string;
    commentId: string;
    text: string;
    upvotes: number;
    downvotes: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare const SuggestionSchema: import("mongoose").Schema<Suggestion, import("mongoose").Model<Suggestion, any, any, any, Document<unknown, any, Suggestion, any, {}> & Suggestion & Required<{
    _id: string;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Suggestion, Document<unknown, {}, import("mongoose").FlatRecord<Suggestion>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Suggestion> & Required<{
    _id: string;
}> & {
    __v: number;
}>;
