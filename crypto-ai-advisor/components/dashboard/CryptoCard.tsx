'use client';

import { CryptoData } from '@/types/crypto';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

interface CryptoCardProps {
  crypto: CryptoData;
  onClick?: () => void;
}

export function CryptoCard({ crypto, onClick }: CryptoCardProps) {
  const isPositive = crypto.price_change_percentage_24h > 0;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <Card
        className="cursor-pointer hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/50"
        onClick={onClick}
      >
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={crypto.image}
                alt={crypto.name}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-bold text-lg">{crypto.name}</h3>
                <p className="text-sm text-muted-foreground uppercase">
                  {crypto.symbol}
                </p>
              </div>
            </div>
            <Badge
              variant={isPositive ? 'default' : 'destructive'}
              className="flex items-center gap-1"
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-2xl font-bold">
                ${crypto.current_price.toLocaleString()}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-muted-foreground">Market Cap</p>
                <p className="font-semibold">
                  ${(crypto.market_cap / 1e9).toFixed(2)}B
                </p>
              </div>
              <div>
                <p className="text-muted-foreground">24h Volume</p>
                <p className="font-semibold">
                  ${(crypto.total_volume / 1e9).toFixed(2)}B
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
