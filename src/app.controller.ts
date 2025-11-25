import { Controller, Get, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AppService } from './app.service';
import { SeedService } from './modules/database/seed.service';

@ApiTags('Application')
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly seedService: SeedService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get application status' })
  @ApiResponse({
    status: 200,
    description: 'Application is running',
  })
  getHello(): string {
    return this.appService.getHello();
  }

  @Post('seed')
  @ApiOperation({ summary: 'Seed database with mock data' })
  @ApiResponse({
    status: 200,
    description: 'Database seeded successfully',
  })
  async seedDatabase(): Promise<{ message: string }> {
    await this.seedService.seedDatabase();
    return { message: 'Database seeded successfully!' };
  }
}
