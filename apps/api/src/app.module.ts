import { Module, type OnApplicationShutdown } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';

@Module({
    imports: [HealthModule],
})

export class AppModule implements OnApplicationShutdown {
    onApplicationShutdown(signal?: string) {
        console.log(`API stopped (${signal})`);
    }
}
