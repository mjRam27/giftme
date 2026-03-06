import { Injectable } from '@nestjs/common';
import axios from 'axios';
import * as cheerio from 'cheerio';

@Injectable()
export class ProductExtractorService {
  async extractMetadata(url: string) {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);

      const metadata: any = {
        title: null,
        image: null,
        description: null,
        price: null,
        currency: 'USD',
      };

      metadata.title =
        $('meta[property="og:title"]').attr('content') ||
        $('meta[name="twitter:title"]').attr('content') ||
        $('title').text() ||
        null;

      metadata.image =
        $('meta[property="og:image"]').attr('content') ||
        $('meta[name="twitter:image"]').attr('content') ||
        $('img').first().attr('src') ||
        null;

      metadata.description =
        $('meta[property="og:description"]').attr('content') ||
        $('meta[name="description"]').attr('content') ||
        $('meta[name="twitter:description"]').attr('content') ||
        null;

      const priceText =
        $('meta[property="og:price:amount"]').attr('content') ||
        $('meta[property="product:price:amount"]').attr('content') ||
        $('.price').first().text() ||
        $('[itemprop="price"]').attr('content') ||
        null;

      if (priceText) {
        const priceMatch = priceText.match(/([\d,]+\.?\d*)/);
        if (priceMatch) {
          metadata.price = parseFloat(priceMatch[1].replace(',', ''));
        }
      }

      const currencyText =
        $('meta[property="og:price:currency"]').attr('content') ||
        $('meta[property="product:price:currency"]').attr('content') ||
        null;

      if (currencyText) {
        metadata.currency = currencyText;
      }

      return metadata;
    } catch (error) {
      console.error('Product extraction error:', error.message);
      return {
        title: null,
        image: null,
        description: null,
        price: null,
        currency: 'USD',
      };
    }
  }
}
