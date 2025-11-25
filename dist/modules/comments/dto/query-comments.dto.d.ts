export declare class QueryCommentsDto {
    postId?: string;
    isReplied?: boolean;
    search?: string;
    sortBy?: string;
    sortDirection?: 'asc' | 'desc';
    page?: number;
    limit?: number;
}
