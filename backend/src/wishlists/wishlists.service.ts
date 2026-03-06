import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class WishlistsService {
  constructor(
    private prisma: PrismaService,
    private activityService: ActivityService,
  ) {}

  async createWishlist(
    userId: string,
    title: string,
    description?: string,
    visibility: 'PRIVATE' | 'FRIENDS' | 'PUBLIC' = 'FRIENDS',
  ) {
    const wishlist = await this.prisma.wishlist.create({
      data: {
        userId,
        title,
        description,
        visibility,
      },
      include: {
        user: true,
        items: true,
      },
    });

    await this.activityService.createActivity(
      userId,
      'user_created_wishlist',
      { wishlistId: wishlist.id, title: wishlist.title },
    );

    return wishlist;
  }

  async getMyWishlists(userId: string) {
    return this.prisma.wishlist.findMany({
      where: { userId },
      include: {
        items: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getWishlist(wishlistId: string, userId: string) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: wishlistId },
      include: {
        items: {
          include: {
            adder: true,
            purchaser: true,
          },
        },
        user: true,
      },
    });

    if (!wishlist) {
      throw new NotFoundException('Wishlist not found');
    }

    if (wishlist.userId !== userId && wishlist.visibility === 'PRIVATE') {
      throw new ForbiddenException('Cannot access private wishlist');
    }

    if (wishlist.visibility === 'FRIENDS' && wishlist.userId !== userId) {
      const friendship = await this.prisma.friendship.findFirst({
        where: {
          OR: [
            { userId, friendId: wishlist.userId, status: 'ACCEPTED' },
            { userId: wishlist.userId, friendId: userId, status: 'ACCEPTED' },
          ],
        },
      });

      if (!friendship) {
        throw new ForbiddenException('Not friends with wishlist owner');
      }
    }

    return wishlist;
  }

  async getPublicWishlist(wishlistId: string) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: wishlistId },
      include: {
        items: {
          include: {
            adder: true,
          },
        },
        user: true,
      },
    });

    if (!wishlist || wishlist.visibility !== 'PUBLIC') {
      throw new NotFoundException('Public wishlist not found');
    }

    return wishlist;
  }

  async getFriendWishlists(userId: string) {
    const friendships = await this.prisma.friendship.findMany({
      where: {
        OR: [
          { userId, status: 'ACCEPTED' },
          { friendId: userId, status: 'ACCEPTED' },
        ],
      },
    });

    const friendIds = friendships.map((f) =>
      f.userId === userId ? f.friendId : f.userId,
    );

    return this.prisma.wishlist.findMany({
      where: {
        userId: { in: friendIds },
        visibility: { in: ['FRIENDS', 'PUBLIC'] },
      },
      include: {
        items: true,
        user: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateWishlist(
    wishlistId: string,
    userId: string,
    title?: string,
    description?: string,
    visibility?: 'PRIVATE' | 'FRIENDS' | 'PUBLIC',
  ) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: wishlistId },
    });

    if (!wishlist) {
      throw new NotFoundException('Wishlist not found');
    }

    if (wishlist.userId !== userId) {
      throw new ForbiddenException('Cannot update this wishlist');
    }

    return this.prisma.wishlist.update({
      where: { id: wishlistId },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(visibility && { visibility }),
      },
      include: {
        items: true,
        user: true,
      },
    });
  }

  async deleteWishlist(wishlistId: string, userId: string) {
    const wishlist = await this.prisma.wishlist.findUnique({
      where: { id: wishlistId },
    });

    if (!wishlist) {
      throw new NotFoundException('Wishlist not found');
    }

    if (wishlist.userId !== userId) {
      throw new ForbiddenException('Cannot delete this wishlist');
    }

    await this.prisma.wishlist.delete({
      where: { id: wishlistId },
    });

    return true;
  }
}
