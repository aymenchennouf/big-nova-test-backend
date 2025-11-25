import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSuggestionDto {
  @ApiProperty({ description: 'ID of the comment this suggestion is for' })
  @IsString()
  @IsNotEmpty()
  commentId: string;

  @ApiProperty({ 
    description: 'Suggested reply text',
    minLength: 10,
    maxLength: 1000,
    example: 'Thank you for your question! Here\'s a helpful response...'
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'Suggestion text must be at least 10 characters long' })
  @MaxLength(1000, { message: 'Suggestion text cannot exceed 1000 characters' })
  text: string;
}