import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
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
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ReplyCommentDto } from './dto/reply-comment.dto';
import { QueryCommentsDto } from './dto/query-comments.dto';
import { Comment } from './entities/comment.entity';

@ApiTags('Comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all comments with filtering and pagination' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved comments',
    type: [Comment],
  })
  async findAll(@Query() queryDto: QueryCommentsDto) {
    return this.commentsService.findAll(queryDto);
  }

  @Get('stats')
  @ApiOperation({ summary: 'Get comment statistics' })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved comment stats',
  })
  async getStats() {
    return this.commentsService.getStats();
  }

  @Get('unreplied')
  @ApiOperation({ summary: 'Get unreplied comments' })
  @ApiQuery({
    name: 'limit',
    required: false,
    type: Number,
    description: 'Number of comments to return',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved unreplied comments',
    type: [Comment],
  })
  async getUnrepliedComments(@Query('limit') limit?: string) {
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.commentsService.getUnrepliedComments(limitNum);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific comment by ID' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Comment ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully retrieved comment',
    type: Comment,
  })
  @ApiResponse({
    status: 404,
    description: 'Comment not found',
  })
  async findOne(@Param('id') id: string) {
    return this.commentsService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new comment' })
  @ApiResponse({
    status: 201,
    description: 'Comment successfully created',
    type: Comment,
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid input data',
  })
  async create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Patch(':id/reply')
  @ApiOperation({ summary: 'Reply to a comment' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Comment ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Successfully replied to comment',
    type: Comment,
  })
  @ApiResponse({
    status: 404,
    description: 'Comment not found',
  })
  @ApiResponse({
    status: 400,
    description: 'Invalid reply data',
  })
  async reply(@Param('id') id: string, @Body() replyDto: ReplyCommentDto) {
    return this.commentsService.reply(id, replyDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a comment' })
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Comment ID',
  })
  @ApiResponse({
    status: 204,
    description: 'Comment successfully deleted',
  })
  @ApiResponse({
    status: 404,
    description: 'Comment not found',
  })
  async remove(@Param('id') id: string) {
    return this.commentsService.remove(id);
  }
}