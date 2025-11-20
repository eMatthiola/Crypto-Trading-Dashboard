# Troubleshooting Guide

## Common Issues and Solutions

### 1. CoinGecko API Rate Limit (429 Error)

**Problem:**
```
Error [AxiosError]: Request failed with status code 429
```

**Cause:**
CoinGecko's free API has rate limits:
- 10-30 requests per minute
- Automatic refresh + manual refresh can trigger rate limiting

**Solutions Implemented:**

#### ✅ Server-side Caching
We've added a 60-second in-memory cache in [app/api/crypto/route.ts](app/api/crypto/route.ts):
- Requests within 60 seconds return cached data
- Reduces API calls significantly
- Returns stale cache data if API fails

#### ✅ Reduced Auto-refresh Frequency
Changed from 30 seconds to 2 minutes in [app/page.tsx](app/page.tsx):
```typescript
// Auto-refresh every 2 minutes (was 30 seconds)
const interval = setInterval(fetchCryptoData, 120000);
```

#### ✅ Graceful Error Handling
- Frontend keeps existing data if fetch fails
- No blank screen when API limit is hit
- Console warnings for debugging

**Best Practices:**
1. Use manual refresh button sparingly
2. Wait at least 1 minute between manual refreshes
3. Cache works automatically - data updates every 60 seconds max

---

### 2. Invalid Source Map Warnings

**Warning:**
```
Invalid source map. Only conformant source maps can be used to find the original code
```

**Impact:** None - these are harmless development warnings from Next.js dependencies

**Solution:** Can be ignored. To suppress, add to `next.config.ts`:
```typescript
webpack: (config) => {
  config.ignoreWarnings = [
    { module: /node_modules\/next/ }
  ];
  return config;
}
```

---

### 3. OpenAI API Key Not Configured

**Symptom:**
AI Advisor shows: "Please configure your OpenAI API Key..."

**Solution:**
1. Create `.env.local` file in project root
2. Add your API key:
   ```
   OPENAI_API_KEY=sk-xxxxxxxxxxxxxxxx
   ```
3. Get API key: https://platform.openai.com/api-keys
4. Restart dev server: `npm run dev`

---

## Rate Limit Recovery

If you hit the rate limit:

1. **Wait 1-2 minutes** - CoinGecko's limit resets
2. **Refresh browser** - cached data will be served
3. **Check console** - look for `X-Cache: HIT` header (cached response)

## Monitoring

Check API response headers in DevTools:
- `X-Cache: HIT` - Data from cache (good!)
- `X-Cache: MISS` - Fresh API call
- `X-Cache: STALE` - Returning old cache due to API error

---

## Alternative Solutions (Future Enhancements)

If rate limiting persists:

### Option 1: Use CoinGecko Pro API
- Higher rate limits
- More reliable
- Costs $129/month

### Option 2: Add Redis Cache
```bash
npm install redis
```
- Persistent cache across server restarts
- Shared cache in production

### Option 3: Use Alternative APIs
- CoinMarketCap API
- Binance API
- Crypto Compare API

### Option 4: Mock Data for Development
Create a local JSON file with sample data for testing without API calls.

---

## Contact

If issues persist, check:
- [CoinGecko API Status](https://status.coingecko.com/)
- GitHub Issues
- Project maintainer: liyouwei654321@gmail.com
