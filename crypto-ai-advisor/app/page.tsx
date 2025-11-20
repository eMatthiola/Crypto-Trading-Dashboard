'use client';

import { useEffect, useState } from 'react';
import { CryptoData } from '@/types/crypto';
import { CryptoCard } from '@/components/dashboard/CryptoCard';
import { AIAdvisor } from '@/components/dashboard/AIAdvisor';
import { PriceChart } from '@/components/dashboard/PriceChart';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function Home() {
  const [cryptoData, setCryptoData] = useState<CryptoData[]>([]);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchCryptoData = async () => {
    try {
      setRefreshing(true);
      const response = await fetch('/api/crypto?limit=8');

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      const data = await response.json();

      // Check if data is valid
      if (data.error) {
        console.error('API Error:', data.error);
        return;
      }

      setCryptoData(data);
      if (!selectedCrypto && data.length > 0) {
        setSelectedCrypto(data[0]);
      }
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      // Keep existing data if fetch fails
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchCryptoData();
    // Auto-refresh every 2 minutes
    const interval = setInterval(fetchCryptoData, 120000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
      {/* 头部 */}
      <header className="border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Crypto AI Advisor
                </h1>
                <p className="text-sm text-muted-foreground">
                  AI-Powered Investment Dashboard
                </p>
              </div>
            </motion.div>
            <Button
              onClick={fetchCryptoData}
              variant="outline"
              size="sm"
              disabled={refreshing}
            >
              <RefreshCw
                className={`w-4 h-4 mr-2 ${refreshing ? 'animate-spin' : ''}`}
              />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="container mx-auto px-4 py-8">
        {loading ? (
          <div className="flex items-center justify-center h-[60vh]">
            <div className="text-center">
              <RefreshCw className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Loading...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左侧：加密货币列表 */}
            <div className="lg:col-span-2 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <h2 className="text-xl font-semibold mb-4">Top Cryptocurrencies</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {cryptoData.map((crypto, index) => (
                    <motion.div
                      key={crypto.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <CryptoCard
                        crypto={crypto}
                        onClick={() => setSelectedCrypto(crypto)}
                      />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* 价格图表 */}
              {selectedCrypto && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <PriceChart crypto={selectedCrypto} />
                </motion.div>
              )}
            </div>

            {/* 右侧：AI 建议 */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="lg:col-span-1"
            >
              <AIAdvisor cryptoData={cryptoData} />
            </motion.div>
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="border-t bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>
            Data Source: CoinGecko API | AI Powered by Anthropic Claude 3.5 Sonnet
          </p>
          <p className="mt-2">
            ⚠️ Cryptocurrency investments carry risks. Please invest responsibly.
          </p>
        </div>
      </footer>
    </div>
  );
}
