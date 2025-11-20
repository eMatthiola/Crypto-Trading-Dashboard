export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  image: string;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface ChartData {
  time: string;
  price: number;
}

export interface AIAdviceRequest {
  cryptoData: CryptoData[];
  question?: string;
}

export interface AIAdviceResponse {
  advice: string;
  timestamp: string;
}
