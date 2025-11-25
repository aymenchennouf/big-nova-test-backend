import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { SuggestionsService } from './suggestions.service';
import { CreateSuggestionDto } from './dto/create-suggestion.dto';
import { RateSuggestionDto } from './dto/rate-suggestion.dto';
import { Suggestion } from './entities/suggestion.entity';

@ApiTags('Suggestions')
@Controller('suggestions')
export class SuggestionsController {
  constructor(private readonly suggestionsService: SuggestionsService) {}

  @Get('comment/:commentId')
  @ApiOperation({ summary: 'Get suggestions for a specific comment' })
  @ApiParam({
    name: 'commentId',
    type: String,
    description: 'Comment ID to get suggestions for',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved suggestions',
    type: [Suggestion],
  })
  @ApiResponse({
    status: 404,
    description: 'Comment not found',
  })
  async getSuggestionsForComment(@Param('commentId') commentId: string) {
    return this.suggestionsService.getSuggestionsForComment(commentId);
  }

  @Get('top-rated')
  @ApiOperation({ summary: 'Get top-rated suggestions' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of suggestions to return',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved top-rated suggestions',
    type: [Suggestion],
  })
  async getTopRatedSuggestions(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.suggestionsService.getTopRatedSuggestions(limitNum);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new suggestion' })
  @ApiResponse({
    status: 201,
    description: 'Suggestion successfully created',
    type: Suggestion,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  @ApiResponse({
    status: 404,
    description: 'Comment not found',
  })
  async create(@Body() createSuggestionDto: CreateSuggestionDto) {
    return this.suggestionsService.createSuggestion(createSuggestionDto);
  }

  @Post(':id/rate')
  @ApiOperation({ summary: 'Rate a suggestion (upvote or downvote)' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Suggestion ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully rated suggestion',
    type: Suggestion,
  })
  @ApiResponse({
    status: 404,
    description: 'Suggestion not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid rating data',
  })
  async rate(@Param('id') id: string, @Body() rateDto: RateSuggestionDto) {
    return this.suggestionsService.rateSuggestion(id, rateDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a suggestion' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Suggestion ID',
  })
  @ApiResponse({
    status: 204,
    description: 'Suggestion successfully deleted',
  })
  @ApiResponse({
    status: 404,
    description: 'Suggestion not found',
  })
  async remove(@Param('id') id: string) {
    return this.suggestionsService.deleteSuggestion(id);
  }
}