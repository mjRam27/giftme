import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { FriendsService } from './friends.service';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver('Friendship')
export class FriendsResolver {
  constructor(private friendsService: FriendsService) {}

  @Mutation('sendFriendRequest')
  @UseGuards(GqlAuthGuard)
  async sendFriendRequest(
    @CurrentUser() user: any,
    @Args('friendEmail') friendEmail: string,
  ) {
    return this.friendsService.sendFriendRequest(user.id, friendEmail);
  }

  @Mutation('acceptFriendRequest')
  @UseGuards(GqlAuthGuard)
  async acceptFriendRequest(
    @CurrentUser() user: any,
    @Args('friendshipId') friendshipId: string,
  ) {
    return this.friendsService.acceptFriendRequest(friendshipId, user.id);
  }

  @Mutation('rejectFriendRequest')
  @UseGuards(GqlAuthGuard)
  async rejectFriendRequest(
    @CurrentUser() user: any,
    @Args('friendshipId') friendshipId: string,
  ) {
    return this.friendsService.rejectFriendRequest(friendshipId, user.id);
  }

  @Mutation('removeFriend')
  @UseGuards(GqlAuthGuard)
  async removeFriend(
    @CurrentUser() user: any,
    @Args('friendId') friendId: string,
  ) {
    return this.friendsService.removeFriend(user.id, friendId);
  }

  @Query('getPendingFriendRequests')
  @UseGuards(GqlAuthGuard)
  async getPendingFriendRequests(@CurrentUser() user: any) {
    return this.friendsService.getPendingFriendRequests(user.id);
  }
}
