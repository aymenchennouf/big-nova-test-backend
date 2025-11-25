"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentsService = void 0;
const common_1 = require("@nestjs/common");
const comment_repository_1 = require("./repositories/comment.repository");
let CommentsService = class CommentsService {
    commentRepository;
    constructor(commentRepository) {
        this.commentRepository = commentRepository;
    }
    async findAll(queryDto) {
        const filters = {
            postId: queryDto.postId,
            isReplied: queryDto.isReplied,
            search: queryDto.search,
        };
        const sort = {
            field: queryDto.sortBy || 'createdAt',
            direction: queryDto.sortDirection || 'desc',
        };
        const pagination = {
            page: queryDto.page || 1,
            limit: queryDto.limit || 10,
        };
        return this.commentRepository.findAll(filters, sort, pagination);
    }
    async findById(id) {
        const comment = await this.commentRepository.findById(id);
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        return comment;
    }
    async create(createCommentDto) {
        const commentData = {
            ...createCommentDto,
            date: createCommentDto.date ? new Date(createCommentDto.date) : new Date(),
            isReplied: false,
            reply: undefined,
        };
        return this.commentRepository.create(commentData);
    }
    async reply(id, replyDto) {
        const comment = await this.commentRepository.findById(id);
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
        const updatedComment = await this.commentRepository.markAsReplied(id, replyDto.reply);
        if (!updatedComment) {
            throw new common_1.NotFoundException(`Failed to update comment with ID ${id}`);
        }
        return updatedComment;
    }
    async remove(id) {
        const comment = await this.commentRepository.delete(id);
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${id} not found`);
        }
    }
    async getStats() {
        return this.commentRepository.getStats();
    }
    async getUnrepliedComments(limit = 10) {
        const filters = { isReplied: false };
        const sort = { field: 'createdAt', direction: 'asc' };
        const pagination = { page: 1, limit };
        return this.commentRepository.findAll(filters, sort, pagination);
    }
};
exports.CommentsService = CommentsService;
exports.CommentsService = CommentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [comment_repository_1.CommentRepository])
], CommentsService);
//# sourceMappingURL=comments.service.js.map