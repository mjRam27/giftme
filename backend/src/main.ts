import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';

dotenv.config();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env.CORS_ORIGINS?.split(',') || '*',
    credentials: true,
  });

  app.setGlobalPrefix('api');

  const port = process.env.PORT || 8001;
  await app.listen(port, '0.0.0.0');
  console.log(`🚀 GiftMe Backend running on http://0.0.0.0:${port}`);
  console.log(`📊 GraphQL Playground: http://0.0.0.0:${port}/api/graphql`);
}

bootstrap();
