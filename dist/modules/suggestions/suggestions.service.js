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
exports.SuggestionsService = void 0;
const common_1 = require("@nestjs/common");
const suggestion_repository_1 = require("./repositories/suggestion.repository");
const comment_repository_1 = require("../comments/repositories/comment.repository");
const suggestionTemplates = [
    'Thank you for your question! Let me clarify this concept for you.',
    "That's an excellent point! Here's how I would approach this:",
    'I appreciate your feedback! You might also consider:',
    'Great question! This is a common challenge that many developers face.',
    'Thanks for sharing your experience! Here is another perspective:',
    "That's a valid concern. Let me address this step by step.",
    "I'm glad this was helpful! For further reading, I'd suggest:",
    "You're absolutely right about that. Here's some additional context:",
    "That's an interesting use case! Here's how you could handle it:",
    'Thank you for the thoughtful comment! Let me expand on this topic:',
];
let SuggestionsService = class SuggestionsService {
    suggestionRepository;
    commentRepository;
    constructor(suggestionRepository, commentRepository) {
        this.suggestionRepository = suggestionRepository;
        this.commentRepository = commentRepository;
    }
    async getSuggestionsForComment(commentId) {
        const comment = await this.commentRepository.findById(commentId);
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${commentId} not found`);
        }
        let suggestions = await this.suggestionRepository.findByCommentId(commentId);
        if (suggestions.length === 0) {
            suggestions = await this.generateSuggestionsForComment(commentId, comment.content);
        }
        return suggestions;
    }
    async createSuggestion(createSuggestionDto) {
        const comment = await this.commentRepository.findById(createSuggestionDto.commentId);
        if (!comment) {
            throw new common_1.NotFoundException(`Comment with ID ${createSuggestionDto.commentId} not found`);
        }
        return this.suggestionRepository.create({
            commentId: createSuggestionDto.commentId,
            text: createSuggestionDto.text,
            upvotes: 0,
            downvotes: 0,
        });
    }
    async rateSuggestion(id, rateDto) {
        const suggestion = await this.suggestionRepository.findById(id);
        if (!suggestion) {
            throw new common_1.NotFoundException(`Suggestion with ID ${id} not found`);
        }
        const updatedSuggestion = await this.suggestionRepository.rate(id, rateDto.isUpvote);
        if (!updatedSuggestion) {
            throw new common_1.NotFoundException(`Failed to update suggestion with ID ${id}`);
        }
        return updatedSuggestion;
    }
    async deleteSuggestion(id) {
        const suggestion = await this.suggestionRepository.delete(id);
        if (!suggestion) {
            throw new common_1.NotFoundException(`Suggestion with ID ${id} not found`);
        }
    }
    async getTopRatedSuggestions(limit = 10) {
        return this.suggestionRepository.getTopRatedSuggestions(limit);
    }
    async generateSuggestionsForComment(commentId, commentContent) {
        const suggestions = [];
        for (let i = 0; i < 3; i++) {
            const baseTemplate = suggestionTemplates[i % suggestionTemplates.length];
            const contextualResponse = this.generateContextualResponse(commentContent, baseTemplate, i);
            suggestions.push({
                commentId,
                text: contextualResponse,
                upvotes: Math.floor(Math.random() * 5),
                downvotes: Math.floor(Math.random() * 2),
            });
        }
        return this.suggestionRepository.createMany(suggestions);
    }
    generateContextualResponse(commentContent, template, index) {
        const lowerContent = commentContent.toLowerCase();
        if (index === 0) {
            if (lowerContent.includes('react') || lowerContent.includes('usestate') || lowerContent.includes('useeffect')) {
                return `${template} For React development, make sure you're following the hooks rules and using the React DevTools for debugging. Check the official React documentation for best practices.`;
            }
            else if (lowerContent.includes('typescript') || lowerContent.includes('generic')) {
                return `${template} TypeScript's type system is powerful. Try using the TypeScript playground to experiment with different type definitions and check the official TypeScript handbook.`;
            }
            else if (lowerContent.includes('mongodb') || lowerContent.includes('database') || lowerContent.includes('index')) {
                return `${template} When working with MongoDB, always consider performance implications. Use compound indexes for complex queries and monitor your query performance with explain().`;
            }
            else if (lowerContent.includes('docker') || lowerContent.includes('image')) {
                return `${template} Docker best practices include using multi-stage builds, minimizing layers, and keeping your images as small as possible. Consider using .dockerignore files.`;
            }
            else if (lowerContent.includes('angular')) {
                return `${template} Angular's CLI provides excellent scaffolding tools. Use 'ng generate' to quickly create components and services, and follow the Angular style guide.`;
            }
            else {
                return `${template} This is a common development challenge. I'd recommend checking the official documentation and community resources for the most current solutions.`;
            }
        }
        else if (index === 1) {
            if (lowerContent.includes('problem') || lowerContent.includes('issue') || lowerContent.includes('error')) {
                return `Here's an alternative approach to consider: Break down the problem into smaller steps and test each part individually. This makes debugging much easier.`;
            }
            else if (lowerContent.includes('best') || lowerContent.includes('recommend')) {
                return `Another perspective to consider: While there are many ways to approach this, the best solution often depends on your specific use case and constraints.`;
            }
            else {
                return `You might also want to consider: Looking at similar implementations in the community or checking if there are existing libraries that solve this problem.`;
            }
        }
        else {
            return `For further learning and deeper understanding: I'd recommend exploring the official documentation, joining relevant developer communities, and practicing with small projects to solidify these concepts.`;
        }
    }
};
exports.SuggestionsService = SuggestionsService;
exports.SuggestionsService = SuggestionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [suggestion_repository_1.SuggestionRepository,
        comment_repository_1.CommentRepository])
], SuggestionsService);
//# sourceMappingURL=suggestions.service.js.map