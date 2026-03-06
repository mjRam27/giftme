import { Processor, Process } from '@nestjs/bull';
import { Job } from 'bull';
import { PrismaService } from '../database/prisma.service';

@Processor('activity')
export class ActivityProcessor {
  constructor(private prisma: PrismaService) {}

  @Process('create-activity')
  async handleCreateActivity(job: Job) {
    const { userId, eventType, metadata } = job.data;

    await this.prisma.activity.create({
      data: {
        userId,
        eventType,
        metadata,
      },
    });

    return { success: true };
  }
}
