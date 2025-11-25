import { IsString, IsNotEmpty, IsDateString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCommentDto {
  @ApiProperty({ description: 'ID of the post' })
  @IsString()
  @IsNotEmpty()
  postId: string;

  @ApiProperty({ description: 'Title of the post' })
  @IsString()
  @IsNotEmpty()
  postTitle: string;

  @ApiProperty({ description: 'Name of the author' })
  @IsString()
  @IsNotEmpty()
  author: string;

  @ApiProperty({ description: 'Comment content' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ description: 'Date when comment was posted' })
  @IsDateString()
  @IsOptional()
  date?: string;
}