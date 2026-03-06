import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ActivityService {
  constructor(
    private prisma: PrismaService,
    @InjectQueue('activity') private activityQueue: Queue,
  ) {}

  async createActivity(userId: string, eventType: string, metadata: any) {
    await this.activityQueue.add('create-activity', {
      userId,
      eventType,
      metadata,
    });
  }

  async getActivityFeed(userId: string, limit: number = 20) {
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
    friendIds.push(userId);

    return this.prisma.activity.findMany({
      where: {
        userId: { in: friendIds },
      },
      include: {
        user: true,
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }
}
