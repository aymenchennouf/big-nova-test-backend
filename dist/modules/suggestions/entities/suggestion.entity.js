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
exports.SuggestionSchema = exports.Suggestion = void 0;
const mongoose_1 = require("@nestjs/mongoose");
const swagger_1 = require("@nestjs/swagger");
let Suggestion = class Suggestion {
    _id;
    commentId;
    text;
    upvotes;
    downvotes;
    createdAt;
    updatedAt;
};
exports.Suggestion = Suggestion;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique identifier for the suggestion' }),
    __metadata("design:type", String)
], Suggestion.prototype, "_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID of the comment this suggestion is for' }),
    (0, mongoose_1.Prop)({ required: true, index: true }),
    __metadata("design:type", String)
], Suggestion.prototype, "commentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Suggested reply text' }),
    (0, mongoose_1.Prop)({ required: true }),
    __metadata("design:type", String)
], Suggestion.prototype, "text", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of upvotes', default: 0 }),
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Suggestion.prototype, "upvotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of downvotes', default: 0 }),
    (0, mongoose_1.Prop)({ default: 0 }),
    __metadata("design:type", Number)
], Suggestion.prototype, "downvotes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the suggestion was created' }),
    __metadata("design:type", Date)
], Suggestion.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the suggestion was last updated' }),
    __metadata("design:type", Date)
], Suggestion.prototype, "updatedAt", void 0);
exports.Suggestion = Suggestion = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], Suggestion);
exports.SuggestionSchema = mongoose_1.SchemaFactory.createForClass(Suggestion);
//# sourceMappingURL=suggestion.entity.js.map