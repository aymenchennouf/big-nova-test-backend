"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const comment_entity_1 = require("../comments/entities/comment.entity");
const suggestion_entity_1 = require("../suggestions/entities/suggestion.entity");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
let SeedService = class SeedService {
    commentModel;
    suggestionModel;
    constructor(commentModel, suggestionModel) {
        this.commentModel = commentModel;
        this.suggestionModel = suggestionModel;
    }
    async seedDatabase() {
        try {
            await this.commentModel.deleteMany({});
            await this.suggestionModel.deleteMany({});
            const jsonFilePath = path.join('/Users/macbook/Desktop/big nova test/comment-management-backend/src/modules/database/Mock_Comments_With_Posts (2).json');
            const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
            console.log(`Loaded ${jsonData.length} records from JSON file`);
            const comments = [];
            const suggestions = [];
            for (let i = 0; i < jsonData.length; i++) {
                const item = jsonData[i];
                const commentData = {
                    postId: `post_${i + 1}`,
                    postTitle: item['Post Title'],
                    author: this.generateRandomAuthor(),
                    content: item['Comment'],
                    date: new Date(item['Comment Date']),
                    isReplied: false,
                    reply: undefined,
                };
                comments.push(commentData);
            }
            const savedComments = await this.commentModel.insertMany(comments);
            console.log(`Seeded ${savedComments.length} comments`);
            for (let i = 0; i < jsonData.length; i++) {
                const item = jsonData[i];
                const commentId = savedComments[i]._id.toString();
                if (item['Suggestion 1']) {
                    suggestions.push({
                        commentId,
                        text: item['Suggestion 1'],
                        upvotes: Math.floor(Math.random() * 15),
                        downvotes: Math.floor(Math.random() * 3),
                    });
                }
                if (item['Suggestion 2']) {
                    suggestions.push({
                        commentId,
                        text: item['Suggestion 2'],
                        upvotes: Math.floor(Math.random() * 12),
                        downvotes: Math.floor(Math.random() * 2),
                    });
                }
                if (item['Suggestion 3']) {
                    suggestions.push({
                        commentId,
                        text: item['Suggestion 3'],
                        upvotes: Math.floor(Math.random() * 10),
                        downvotes: Math.floor(Math.random() * 4),
                    });
                }
            }
            await this.suggestionModel.insertMany(suggestions);
            console.log(`Generated ${suggestions.length} suggestions`);
            console.log('Database seeded successfully with real data!');
        }
        catch (error) {
            console.error('Error seeding database:', error);
            throw error;
        }
    }
    generateRandomAuthor() {
        const authors = [
            'John Smith', 'Sarah Johnson', 'Michael Brown', 'Emily Davis', 'David Wilson',
            'Jessica Garcia', 'Christopher Martinez', 'Amanda Anderson', 'Matthew Taylor',
            'Ashley Thomas', 'Daniel Jackson', 'Stephanie White', 'James Harris', 'Nicole Martin',
            'Robert Thompson', 'Melissa Garcia', 'William Rodriguez', 'Laura Lewis', 'Richard Lee',
            'Kimberly Walker', 'Charles Hall', 'Lisa Allen', 'Joseph Young', 'Donna Hernandez',
            'Thomas King', 'Carol Wright', 'Christopher Lopez', 'Sharon Hill', 'Mark Green',
            'Sandra Adams', 'Paul Baker', 'Deborah Gonzalez', 'Steven Nelson', 'Karen Carter',
            'Edward Mitchell', 'Nancy Perez', 'Brian Roberts', 'Helen Turner', 'Kevin Phillips',
            'Betty Campbell', 'Timothy Parker', 'Dorothy Evans', 'Jose Edwards', 'Maria Collins',
            'Ryan Stewart', 'Ruth Sanchez', 'Gary Morris', 'Sharon Rogers', 'Nicholas Reed'
        ];
        return authors[Math.floor(Math.random() * authors.length)];
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(comment_entity_1.Comment.name)),
    __param(1, (0, mongoose_1.InjectModel)(suggestion_entity_1.Suggestion.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], SeedService);
//# sourceMappingURL=seed.service.js.map