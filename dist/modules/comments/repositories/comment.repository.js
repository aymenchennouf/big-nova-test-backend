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
exports.CommentRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const comment_entity_1 = require("../entities/comment.entity");
let CommentRepository = class CommentRepository {
    commentModel;
    constructor(commentModel) {
        this.commentModel = commentModel;
    }
    async findAll(filters = {}, sort = { field: 'createdAt', direction: 'desc' }, pagination = { page: 1, limit: 10 }) {
        const query = {};
        if (filters.postId) {
            query.postId = filters.postId;
        }
        if (filters.isReplied !== undefined) {
            query.isReplied = filters.isReplied;
        }
        if (filters.search) {
            query.$or = [
                { content: { $regex: filters.search, $options: 'i' } },
                { author: { $regex: filters.search, $options: 'i' } },
                { postTitle: { $regex: filters.search, $options: 'i' } },
                { reply: { $regex: filters.search, $options: 'i' } }
            ];
        }
        const sortObj = { [sort.field]: sort.direction === 'asc' ? 1 : -1 };
        const skip = (pagination.page - 1) * pagination.limit;
        const [comments, total] = await Promise.all([
            this.commentModel.find(query).sort(sortObj).skip(skip).limit(pagination.limit).exec(),
            this.commentModel.countDocuments(query).exec(),
        ]);
        const totalPages = Math.ceil(total / pagination.limit);
        return {
            comments,
            total,
            page: pagination.page,
            totalPages,
        };
    }
    async findById(id) {
        return this.commentModel.findById(id).exec();
    }
    async create(commentData) {
        const comment = new this.commentModel(commentData);
        return comment.save();
    }
    async update(id, updateData) {
        return this.commentModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
    }
    async delete(id) {
        return this.commentModel.findByIdAndDelete(id).exec();
    }
    async markAsReplied(id, reply) {
        return this.commentModel.findByIdAndUpdate(id, { isReplied: true, reply, updatedAt: new Date() }, { new: true }).exec();
    }
    async getStats() {
        const [total, replied] = await Promise.all([
            this.commentModel.countDocuments().exec(),
            this.commentModel.countDocuments({ isReplied: true }).exec(),
        ]);
        return {
            total,
            replied,
            pending: total - replied,
        };
    }
};
exports.CommentRepository = CommentRepository;
exports.CommentRepository = CommentRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(comment_entity_1.Comment.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CommentRepository);
//# sourceMappingURL=comment.repository.js.map