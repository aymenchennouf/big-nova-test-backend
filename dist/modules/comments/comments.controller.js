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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const comments_service_1 = require("./comments.service");
const create_comment_dto_1 = require("./dto/create-comment.dto");
const reply_comment_dto_1 = require("./dto/reply-comment.dto");
const query_comments_dto_1 = require("./dto/query-comments.dto");
const comment_entity_1 = require("./entities/comment.entity");
let CommentsController = class CommentsController {
    commentsService;
    constructor(commentsService) {
        this.commentsService = commentsService;
    }
    async findAll(queryDto) {
        return this.commentsService.findAll(queryDto);
    }
    async getStats() {
        return this.commentsService.getStats();
    }
    async getUnrepliedComments(limit) {
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.commentsService.getUnrepliedComments(limitNum);
    }
    async findOne(id) {
        return this.commentsService.findById(id);
    }
    async create(createCommentDto) {
        return this.commentsService.create(createCommentDto);
    }
    async reply(id, replyDto) {
        return this.commentsService.reply(id, replyDto);
    }
    async remove(id) {
        return this.commentsService.remove(id);
    }
};
exports.CommentsController = CommentsController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Get all comments with filtering and pagination' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved comments',
        type: [comment_entity_1.Comment],
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [query_comments_dto_1.QueryCommentsDto]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, swagger_1.ApiOperation)({ summary: 'Get comment statistics' }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved comment stats',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('unreplied'),
    (0, swagger_1.ApiOperation)({ summary: 'Get unreplied comments' }),
    (0, swagger_1.ApiQuery)({
        name: 'limit',
        required: false,
        type: Number,
        description: 'Number of comments to return',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved unreplied comments',
        type: [comment_entity_1.Comment],
    }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "getUnrepliedComments", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get a specific comment by ID' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: String,
        description: 'Comment ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved comment',
        type: comment_entity_1.Comment,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Comment not found',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new comment' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Comment successfully created',
        type: comment_entity_1.Comment,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid input data',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_comment_dto_1.CreateCommentDto]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id/reply'),
    (0, swagger_1.ApiOperation)({ summary: 'Reply to a comment' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: String,
        description: 'Comment ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully replied to comment',
        type: comment_entity_1.Comment,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Comment not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid reply data',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, reply_comment_dto_1.ReplyCommentDto]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "reply", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a comment' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: String,
        description: 'Comment ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Comment successfully deleted',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Comment not found',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CommentsController.prototype, "remove", null);
exports.CommentsController = CommentsController = __decorate([
    (0, swagger_1.ApiTags)('Comments'),
    (0, common_1.Controller)('comments'),
    __metadata("design:paramtypes", [comments_service_1.CommentsService])
], CommentsController);
//# sourceMappingURL=comments.controller.js.map