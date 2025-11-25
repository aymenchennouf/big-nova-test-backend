import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ApiProperty } from '@nestjs/swagger';

export type SuggestionDocument = Suggestion & Document;

@Schema({ timestamps: true })
export class Suggestion {
  @ApiProperty({ description: 'Unique identifier for the suggestion' })
  _id: string;

  @ApiProperty({ description: 'ID of the comment this suggestion is for' })
  @Prop({ required: true, index: true })
  commentId: string;

  @ApiProperty({ description: 'Suggested reply text' })
  @Prop({ required: true })
  text: string;

  @ApiProperty({ description: 'Number of upvotes', default: 0 })
  @Prop({ default: 0 })
  upvotes: number;

  @ApiProperty({ description: 'Number of downvotes', default: 0 })
  @Prop({ default: 0 })
  downvotes: number;

  @ApiProperty({ description: 'When the suggestion was created' })
  createdAt: Date;

  @ApiProperty({ description: 'When the suggestion was last updated' })
  updatedAt: Date;
}

export const SuggestionSchema = SchemaFactory.createForClass(Suggestion);