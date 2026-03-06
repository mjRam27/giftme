import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { WishlistsService } from './wishlists.service';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver('Wishlist')
export class WishlistsResolver {
  constructor(private wishlistsService: WishlistsService) {}

  @Query('getMyWishlists')
  @UseGuards(GqlAuthGuard)
  async getMyWishlists(@CurrentUser() user: any) {
    return this.wishlistsService.getMyWishlists(user.id);
  }

  @Query('getWishlist')
  @UseGuards(GqlAuthGuard)
  async getWishlist(@Args('id') id: string, @CurrentUser() user: any) {
    return this.wishlistsService.getWishlist(id, user.id);
  }

  @Query('getPublicWishlist')
  async getPublicWishlist(@Args('id') id: string) {
    return this.wishlistsService.getPublicWishlist(id);
  }

  @Query('getFriendWishlists')
  @UseGuards(GqlAuthGuard)
  async getFriendWishlists(@CurrentUser() user: any) {
    return this.wishlistsService.getFriendWishlists(user.id);
  }

  @Mutation('createWishlist')
  @UseGuards(GqlAuthGuard)
  async createWishlist(
    @CurrentUser() user: any,
    @Args('input') input: any,
  ) {
    return this.wishlistsService.createWishlist(
      user.id,
      input.title,
      input.description,
      input.visibility,
    );
  }

  @Mutation('updateWishlist')
  @UseGuards(GqlAuthGuard)
  async updateWishlist(
    @Args('id') id: string,
    @Args('input') input: any,
    @CurrentUser() user: any,
  ) {
    return this.wishlistsService.updateWishlist(
      id,
      user.id,
      input.title,
      input.description,
      input.visibility,
    );
  }

  @Mutation('deleteWishlist')
  @UseGuards(GqlAuthGuard)
  async deleteWishlist(@Args('id') id: string, @CurrentUser() user: any) {
    return this.wishlistsService.deleteWishlist(id, user.id);
  }
}
