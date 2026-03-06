import { Resolver, Mutation, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ItemsService } from './items.service';
import { GqlAuthGuard } from '../common/guards/gql-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Resolver('WishlistItem')
export class ItemsResolver {
  constructor(private itemsService: ItemsService) {}

  @Mutation('addItemToWishlist')
  @UseGuards(GqlAuthGuard)
  async addItemToWishlist(
    @CurrentUser() user: any,
    @Args('input') input: any,
  ) {
    return this.itemsService.addItem(
      user.id,
      input.wishlistId,
      input.productName,
      input.productUrl,
      input.productImage,
      input.price,
      input.currency,
      input.description,
    );
  }

  @Mutation('updateItem')
  @UseGuards(GqlAuthGuard)
  async updateItem(
    @Args('id') id: string,
    @CurrentUser() user: any,
    @Args('productName') productName?: string,
    @Args('price') price?: number,
    @Args('description') description?: string,
  ) {
    return this.itemsService.updateItem(
      id,
      user.id,
      productName,
      price,
      description,
    );
  }

  @Mutation('deleteItem')
  @UseGuards(GqlAuthGuard)
  async deleteItem(@Args('id') id: string, @CurrentUser() user: any) {
    return this.itemsService.deleteItem(id, user.id);
  }

  @Mutation('markItemPurchased')
  @UseGuards(GqlAuthGuard)
  async markItemPurchased(@Args('id') id: string, @CurrentUser() user: any) {
    return this.itemsService.markItemPurchased(id, user.id);
  }

  @Mutation('markItemReserved')
  @UseGuards(GqlAuthGuard)
  async markItemReserved(@Args('id') id: string, @CurrentUser() user: any) {
    return this.itemsService.markItemReserved(id, user.id);
  }

  @Query('extractProductMetadata')
  @UseGuards(GqlAuthGuard)
  async extractProductMetadata(@Args('input') input: { url: string }) {
    return this.itemsService.extractProductMetadata(input.url);
  }
}
