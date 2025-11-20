import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

// Initialize Anthropic Claude client
const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    })
  : null;

export async function POST(request: Request) {
  try {
    const { cryptoData, question } = await request.json();

    // Check if Anthropic API Key is configured
    if (!anthropic || process.env.ANTHROPIC_API_KEY === 'DEMO_MODE') {
      // Demo mode - return intelligent mock response
      return generateDemoAdvice(cryptoData, question);
    }

    // Build market data summary
    const marketSummary = cryptoData
      .slice(0, 5)
      .map(
        (crypto: any) =>
          `${crypto.name} (${crypto.symbol.toUpperCase()}): $${crypto.current_price.toFixed(2)}, 24h change: ${crypto.price_change_percentage_24h.toFixed(2)}%`
      )
      .join('\n');

    // Build prompt
    const systemPrompt = `You are a professional cryptocurrency investment advisor. Based on current market data, provide objective and professional investment advice.
Important notes:
1. All advice is for reference only and does not constitute investment advice
2. Remind users that cryptocurrency investments carry risks
3. Respond in English, using professional but accessible language
4. Keep advice around 200 words

Current market data:
${marketSummary}`;

    const userPrompt = question || 'Based on current market conditions, give me some investment advice';

    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 500,
      messages: [
        {
          role: 'user',
          content: `${systemPrompt}\n\n${userPrompt}`,
        },
      ],
    });

    const advice = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({
      advice,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('AI API Error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate AI advice' },
      { status: 500 }
    );
  }
}

// Demo mode response generator
function generateDemoAdvice(cryptoData: any[], question: string) {
  const topCrypto = cryptoData[0];
  const advice = `Based on current market analysis, here's my investment perspective:

${topCrypto.name} is showing ${topCrypto.price_change_percentage_24h > 0 ? 'positive' : 'negative'} momentum with a ${Math.abs(topCrypto.price_change_percentage_24h).toFixed(2)}% 24-hour change. The current price sits at $${topCrypto.current_price.toFixed(2)}.

Key considerations:
1. Market volatility remains high - consider dollar-cost averaging
2. Diversification across multiple cryptocurrencies reduces risk
3. Only invest what you can afford to lose
4. Monitor regulatory developments and market sentiment

Remember: This is for educational purposes only and not financial advice. Always conduct your own research before making investment decisions.

⚠️ Please configure your Anthropic API Key to get real-time AI-powered advice.`;

  return NextResponse.json({
    advice,
    timestamp: new Date().toISOString(),
  });
}
