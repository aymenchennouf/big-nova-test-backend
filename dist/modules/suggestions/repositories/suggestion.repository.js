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
exports.SuggestionRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const suggestion_entity_1 = require("../entities/suggestion.entity");
let SuggestionRepository = class SuggestionRepository {
    suggestionModel;
    constructor(suggestionModel) {
        this.suggestionModel = suggestionModel;
    }
    async findByCommentId(commentId) {
        return this.suggestionModel
            .find({ commentId })
            .sort({ upvotes: -1, createdAt: -1 })
            .limit(3)
            .exec();
    }
    async findById(id) {
        return this.suggestionModel.findById(id).exec();
    }
    async create(suggestionData) {
        const suggestion = new this.suggestionModel(suggestionData);
        return suggestion.save();
    }
    async createMany(suggestionsData) {
        return this.suggestionModel.insertMany(suggestionsData);
    }
    async rate(id, isUpvote) {
        const updateData = isUpvote
            ? { $inc: { upvotes: 1 } }
            : { $inc: { downvotes: 1 } };
        return this.suggestionModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    }
    async delete(id) {
        return this.suggestionModel.findByIdAndDelete(id).exec();
    }
    async deleteByCommentId(commentId) {
        return this.suggestionModel.deleteMany({ commentId }).exec();
    }
    async getTopRatedSuggestions(limit = 10) {
        return this.suggestionModel
            .find()
            .sort({ upvotes: -1, downvotes: 1 })
            .limit(limit)
            .exec();
    }
};
exports.SuggestionRepository = SuggestionRepository;
exports.SuggestionRepository = SuggestionRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(suggestion_entity_1.Suggestion.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SuggestionRepository);
//# sourceMappingURL=suggestion.repository.js.map