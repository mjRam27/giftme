import { Module, Global } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ActivityService } from './activity.service';
import { ActivityResolver } from './activity.resolver';
import { ActivityProcessor } from './activity.processor';

@Global()
@Module({
  imports: [
    BullModule.registerQueue({
      name: 'activity',
    }),
  ],
  providers: [ActivityService, ActivityResolver, ActivityProcessor],
  exports: [ActivityService],
})
export class ActivityModule {}
