import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type CommentDocument = Comment & Document;

@Schema({ timestamps: true })
export class Comment {
  @ApiProperty({ description: 'Unique identifier for the comment' })
  _id: string;

  @ApiProperty({ description: 'ID of the post this comment belongs to' })
  @Prop({ required: true, index: true })
  postId: string;

  @ApiProperty({ description: 'Title of the post' })
  @Prop({ required: true })
  postTitle: string;

  @ApiProperty({ description: 'Name of the comment author' })
  @Prop({ required: true })
  author: string;

  @ApiProperty({ description: 'Content of the comment' })
  @Prop({ required: true })
  content: string;

  @ApiProperty({ description: 'Date when the comment was posted' })
  @Prop({ required: true })
  date: Date;

  @ApiProperty({ description: 'Whether the comment has been replied to' })
  @Prop({ default: false, index: true })
  isReplied: boolean;

  @ApiProperty({ description: 'Reply content if responded' })
  @Prop({ default: null })
  reply: string;

  @ApiProperty({ description: 'When the comment was created' })
  createdAt: Date;

  @ApiProperty({ description: 'When the comment was last updated' })
  updatedAt: Date;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);