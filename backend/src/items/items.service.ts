import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ActivityService } from '../activity/activity.service';
import { ProductExtractorService } from './product-extractor.service';

@Injectable()
export class ItemsService {
  constructor(
    private prisma: PrismaService,
    private activityService: ActivityService,
    private productExtractor: ProductExtractorService,
  ) {}

  async addItem(
    userId: string,
    wishlistId: string,
    productName: string,
    productUrl?: string,
    productImage?: string,
    price?: number,
    currency?: string,
    description?: string,
  ) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: wishlistId },
    });

    if (!wishlist) {
      throw new NotFoundException('Wishlist not found');
    }

    if (wishlist.userId !== userId) {
      throw new ForbiddenException('Cannot add items to this wishlist');
    }

    const item = await this.prisma.wishlistItem.create({
      data: {
        wishlistId,
        productName,
        productUrl,
        productImage,
        price,
        currency: currency || 'USD',
        description,
        addedBy: userId,
      },
      include: {
        wishlist: true,
        adder: true,
      },
    });

    await this.activityService.createActivity(userId, 'user_added_item', {
      itemId: item.id,
      productName: item.productName,
      wishlistId: wishlist.id,
      wishlistTitle: wishlist.title,
    });

    return item;
  }

  async updateItem(
    itemId: string,
    userId: string,
    productName?: string,
    price?: number,
    description?: string,
  ) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id: itemId },
      include: { wishlist: true },
    });

    if (!item) {
      throw new NotFoundException('Item not found');
    }

    if (item.wishlist.userId !== userId) {
      throw new ForbiddenException('Cannot update this item');
    }

    return this.prisma.wishlistItem.update({
      where: { id: itemId },
      data: {
        ...(productName && { productName }),
        ...(price !== undefined && { price }),
        ...(description !== undefined && { description }),
      },
      include: {
        wishlist: true,
        adder: true,
      },
    });
  }

  async deleteItem(itemId: string, userId: string) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id: itemId },
      include: { wishlist: true },
    });

    if (!item) {
      throw new NotFoundException('Item not found');
    }

    if (item.wishlist.userId !== userId) {
      throw new ForbiddenException('Cannot delete this item');
    }

    await this.prisma.wishlistItem.delete({
      where: { id: itemId },
    });

    return true;
  }

  async markItemPurchased(itemId: string, userId: string) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id: itemId },
      include: { wishlist: { include: { user: true } } },
    });

    if (!item) {
      throw new NotFoundException('Item not found');
    }

    const updatedItem = await this.prisma.wishlistItem.update({
      where: { id: itemId },
      data: {
        isPurchased: true,
        purchasedBy: userId,
      },
      include: {
        wishlist: true,
        adder: true,
        purchaser: true,
      },
    });

    await this.activityService.createActivity(
      item.wishlist.userId,
      'friend_purchased_item',
      {
        itemId: item.id,
        productName: item.productName,
        purchasedBy: userId,
      },
    );

    return updatedItem;
  }

  async markItemReserved(itemId: string, userId: string) {
    const item = await this.prisma.wishlistItem.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      throw new NotFoundException('Item not found');
    }

    return this.prisma.wishlistItem.update({
      where: { id: itemId },
      data: {
        isReserved: true,
      },
      include: {
        wishlist: true,
        adder: true,
      },
    });
  }

  async extractProductMetadata(url: string) {
    return this.productExtractor.extractMetadata(url);
  }
}
