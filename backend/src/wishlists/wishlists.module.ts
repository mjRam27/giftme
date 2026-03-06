import { Module } from '@nestjs/common';
import { WishlistsService } from './wishlists.service';
import { WishlistsResolver } from './wishlists.resolver';
import { ActivityModule } from '../activity/activity.module';

@Module({
  imports: [ActivityModule],
  providers: [WishlistsService, WishlistsResolver],
  exports: [WishlistsService],
})
export class WishlistsModule {}
