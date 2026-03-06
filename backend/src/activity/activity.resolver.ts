import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ActivityService } from './activity.service';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver('Activity')
export class ActivityResolver {
  constructor(private activityService: ActivityService) {}

  @Query('getActivityFeed')
  @UseGuards(GqlAuthGuard)
  async getActivityFeed(
    @CurrentUser() user: any,
    @Args('limit') limit?: number,
  ) {
    return this.activityService.getActivityFeed(user.id, limit || 20);
  }
}
