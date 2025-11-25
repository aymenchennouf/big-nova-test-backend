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
exports.CommentSchema = exports.Comment = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
let Comment = class Comment {
    _id;
    postId;
    postTitle;
    author;
    content;
    date;
    isReplied;
    reply;
    createdAt;
    updatedAt;
};
exports.Comment = Comment;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the comment' }),
    __metadata("design:type", String)
], Comment.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the post this comment belongs to' }),
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Comment.prototype, "postId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Title of the post' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Comment.prototype, "postTitle", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Name of the comment author' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Comment.prototype, "author", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Content of the comment' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Comment.prototype, "content", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date when the comment was posted' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", Date)
], Comment.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the comment has been replied to' }),
    (0, mongoose_1.Prop)({ default: false, index: true }),
    __metadata("design:type", Boolean)
], Comment.prototype, "isReplied", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reply content if responded' }),
    (0, mongoose_1.Prop)({ default: null }),
    __metadata("design:type", String)
], Comment.prototype, "reply", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the comment was created' }),
    __metadata("design:type", Date)
], Comment.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the comment was last updated' }),
    __metadata("design:type", Date)
], Comment.prototype, "updatedAt", void 0);
exports.Comment = Comment = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Comment);
exports.CommentSchema = mongoose_1.SchemaFactory.createForClass(Comment);
//# sourceMappingURL=comment.entity.js.map