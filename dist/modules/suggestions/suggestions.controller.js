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
exports.SuggestionsController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const suggestions_service_1 = require("./suggestions.service");
const create_suggestion_dto_1 = require("./dto/create-suggestion.dto");
const rate_suggestion_dto_1 = require("./dto/rate-suggestion.dto");
const suggestion_entity_1 = require("./entities/suggestion.entity");
let SuggestionsController = class SuggestionsController {
    suggestionsService;
    constructor(suggestionsService) {
        this.suggestionsService = suggestionsService;
    }
    async getSuggestionsForComment(commentId) {
        return this.suggestionsService.getSuggestionsForComment(commentId);
    }
    async getTopRatedSuggestions(limit) {
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.suggestionsService.getTopRatedSuggestions(limitNum);
    }
    async create(createSuggestionDto) {
        return this.suggestionsService.createSuggestion(createSuggestionDto);
    }
    async rate(id, rateDto) {
        return this.suggestionsService.rateSuggestion(id, rateDto);
    }
    async remove(id) {
        return this.suggestionsService.deleteSuggestion(id);
    }
};
exports.SuggestionsController = SuggestionsController;
__decorate([
    (0, common_1.Get)('comment/:commentId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get suggestions for a specific comment' }),
    (0, swagger_1.ApiParam)({
        name: 'commentId',
        type: String,
        description: 'Comment ID to get suggestions for',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved suggestions',
        type: [suggestion_entity_1.Suggestion],
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Comment not found',
    }),
    __param(0, (0, common_1.Param)('commentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SuggestionsController.prototype, "getSuggestionsForComment", null);
__decorate([
    (0, common_1.Get)('top-rated'),
    (0, swagger_1.ApiOperation)({ summary: 'Get top-rated suggestions' }),
    (0, swagger_1.ApiQuery)({
        name: 'limit',
        required: false,
        type: Number,
        description: 'Number of suggestions to return',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully retrieved top-rated suggestions',
        type: [suggestion_entity_1.Suggestion],
    }),
    __param(0, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SuggestionsController.prototype, "getTopRatedSuggestions", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new suggestion' }),
    (0, swagger_1.ApiResponse)({
        status: 201,
        description: 'Suggestion successfully created',
        type: suggestion_entity_1.Suggestion,
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid input data',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Comment not found',
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_suggestion_dto_1.CreateSuggestionDto]),
    __metadata("design:returntype", Promise)
], SuggestionsController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/rate'),
    (0, swagger_1.ApiOperation)({ summary: 'Rate a suggestion (upvote or downvote)' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: String,
        description: 'Suggestion ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 200,
        description: 'Successfully rated suggestion',
        type: suggestion_entity_1.Suggestion,
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Suggestion not found',
    }),
    (0, swagger_1.ApiResponse)({
        status: 400,
        description: 'Invalid rating data',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, rate_suggestion_dto_1.RateSuggestionDto]),
    __metadata("design:returntype", Promise)
], SuggestionsController.prototype, "rate", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    (0, swagger_1.ApiOperation)({ summary: 'Delete a suggestion' }),
    (0, swagger_1.ApiParam)({
        name: 'id',
        type: String,
        description: 'Suggestion ID',
    }),
    (0, swagger_1.ApiResponse)({
        status: 204,
        description: 'Suggestion successfully deleted',
    }),
    (0, swagger_1.ApiResponse)({
        status: 404,
        description: 'Suggestion not found',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], SuggestionsController.prototype, "remove", null);
exports.SuggestionsController = SuggestionsController = __decorate([
    (0, swagger_1.ApiTags)('Suggestions'),
    (0, common_1.Controller)('suggestions'),
    __metadata("design:paramtypes", [suggestions_service_1.SuggestionsService])
], SuggestionsController);
//# sourceMappingURL=suggestions.controller.js.map