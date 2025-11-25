import { IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RateSuggestionDto {
  @ApiProperty({ 
    description: 'Whether this is an upvote (true) or downvote (false)',
    example: true
  })
  @IsBoolean()
  isUpvote: boolean;
}