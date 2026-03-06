import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver('User')
export class UsersResolver {
  constructor(private usersService: UsersService) {}

  @Query('me')
  @UseGuards(GqlAuthGuard)
  async me(@CurrentUser() user: any) {
    return this.usersService.findById(user.id);
  }

  @Query('searchUsers')
  @UseGuards(GqlAuthGuard)
  async searchUsers(@Args('query') query: string) {
    return this.usersService.searchUsers(query);
  }

  @Query('getMyFriends')
  @UseGuards(GqlAuthGuard)
  async getMyFriends(@CurrentUser() user: any) {
    return this.usersService.getFriends(user.id);
  }

  @Mutation('updateProfile')
  @UseGuards(GqlAuthGuard)
  async updateProfile(
    @CurrentUser() user: any,
    @Args('name') name?: string,
    @Args('avatar') avatar?: string,
  ) {
    return this.usersService.updateProfile(user.id, name, avatar);
  }
}
