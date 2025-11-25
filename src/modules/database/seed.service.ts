import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment, CommentDocument } from '../comments/entities/comment.entity';
import { Suggestion, SuggestionDocument } from '../suggestions/entities/suggestion.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Comment.name) private commentModel: Model<CommentDocument>,
    @InjectModel(Suggestion.name) private suggestionModel: Model<SuggestionDocument>,
  ) {}

  async seedDatabase(): Promise<void> {
    try {
      // Clear existing data
      await this.commentModel.deleteMany({});
      await this.suggestionModel.deleteMany({});

      // Load JSON data
      const jsonFilePath = path.join('/Users/macbook/Desktop/big nova test/comment-management-backend/src/modules/database/Mock_Comments_With_Posts (2).json');
      const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf8'));
      
      console.log(`Loaded ${jsonData.length} records from JSON file`);

      // Transform JSON data to comment format
      const comments: any[] = [];
      const suggestions: any[] = [];
      
      for (let i = 0; i < jsonData.length; i++) {
        const item = jsonData[i];
        
        // Create comment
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

      // Insert comments
      const savedComments = await this.commentModel.insertMany(comments);
      console.log(`Seeded ${savedComments.length} comments`);

      // Create suggestions from JSON data
      for (let i = 0; i < jsonData.length; i++) {
        const item = jsonData[i];
        const commentId = savedComments[i]._id.toString();
        
        // Create 3 suggestions from the JSON data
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
    } catch (error) {
      console.error('Error seeding database:', error);
      throw error;
    }
  }

  private generateRandomAuthor(): string {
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
}