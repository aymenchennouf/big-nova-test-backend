import { AppService } from './app.service';
import { SeedService } from './modules/database/seed.service';
export declare class AppController {
    private readonly appService;
    private readonly seedService;
    constructor(appService: AppService, seedService: SeedService);
    getHello(): string;
    seedDatabase(): Promise<{
        message: string;
    }>;
}
