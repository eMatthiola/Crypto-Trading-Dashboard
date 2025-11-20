import axios from 'axios';
import { CryptoData } from '@/types/crypto';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

export class CoinGeckoService {
  // 获取热门加密货币列表
  static async getTopCryptos(limit: number = 10): Promise<CryptoData[]> {
    try {
      const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
        params: {
          vs_currency: 'usd',
          order: 'market_cap_desc',
          per_page: limit,
          page: 1,
          sparkline: true,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      throw new Error('Failed to fetch cryptocurrency data');
    }
  }

  // 获取单个加密货币的历史价格数据
  static async getCryptoHistory(coinId: string, days: number = 7) {
    try {
      const response = await axios.get(
        `${COINGECKO_API}/coins/${coinId}/market_chart`,
        {
          params: {
            vs_currency: 'usd',
            days: days,
          },
        }
      );

      // 转换数据格式为图表友好的格式
      return response.data.prices.map((item: [number, number]) => ({
        time: new Date(item[0]).toLocaleDateString(),
        price: item[1],
      }));
    } catch (error) {
      console.error('Error fetching crypto history:', error);
      throw new Error('Failed to fetch cryptocurrency history');
    }
  }

  // 获取市场概览
  static async getMarketOverview() {
    try {
      const response = await axios.get(`${COINGECKO_API}/global`);
      return response.data.data;
    } catch (error) {
      console.error('Error fetching market overview:', error);
      throw new Error('Failed to fetch market overview');
    }
  }
}
