import { IsString, IsNotEmpty, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ReplyCommentDto {
  @ApiProperty({ 
    description: 'Reply content',
    minLength: 10,
    maxLength: 1000,
    example: 'Thank you for your question! Here\'s the answer...'
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: 'Reply must be at least 10 characters long' })
  @MaxLength(1000, { message: 'Reply cannot exceed 1000 characters' })
  reply: string;
}