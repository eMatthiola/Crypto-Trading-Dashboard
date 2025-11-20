import { NextResponse } from 'next/server';
import { CoinGeckoService } from '@/lib/services/coingecko';

// Simple in-memory cache
let cache: { data: any; timestamp: number } | null = null;
const CACHE_DURATION = 60000; // 60 seconds

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');

    // Check cache first
    const now = Date.now();
    if (cache && now - cache.timestamp < CACHE_DURATION) {
      return NextResponse.json(cache.data, {
        headers: {
          'X-Cache': 'HIT',
        },
      });
    }

    // Fetch fresh data
    const data = await CoinGeckoService.getTopCryptos(limit);

    // Update cache
    cache = { data, timestamp: now };

    return NextResponse.json(data, {
      headers: {
        'X-Cache': 'MISS',
      },
    });
  } catch (error: any) {
    console.error('API Error:', error.message);

    // Return cached data if available, even if stale
    if (cache) {
      return NextResponse.json(cache.data, {
        headers: {
          'X-Cache': 'STALE',
        },
      });
    }

    return NextResponse.json(
      { error: 'Failed to fetch crypto data. Please try again later.' },
      { status: 500 }
    );
  }
}
