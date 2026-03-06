import { Module } from '@nestjs/common';
import { ItemsService } from './items.service';
import { ItemsResolver } from './items.resolver';
import { ActivityModule } from '../activity/activity.module';
import { ProductExtractorService } from './product-extractor.service';

@Module({
  imports: [ActivityModule],
  providers: [ItemsService, ItemsResolver, ProductExtractorService],
  exports: [ItemsService],
})
export class ItemsModule {}
