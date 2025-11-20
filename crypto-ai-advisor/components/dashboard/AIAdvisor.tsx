'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { CryptoData } from '@/types/crypto';

interface AIAdvisorProps {
  cryptoData: CryptoData[];
}

export function AIAdvisor({ cryptoData }: AIAdvisorProps) {
  const [question, setQuestion] = useState('');
  const [advice, setAdvice] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGetAdvice = async () => {
    if (!cryptoData.length) return;

    setLoading(true);
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cryptoData,
          question: question || undefined,
        }),
      });

      const data = await response.json();
      if (data.advice) {
        setAdvice(data.advice);
      } else {
        setAdvice('Sorry, unable to generate advice. Please check API configuration.');
      }
    } catch (error) {
      console.error('Error getting AI advice:', error);
      setAdvice('Failed to get advice. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-2 border-primary/20 shadow-xl">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          <CardTitle className="text-2xl">AI Investment Advisor</CardTitle>
        </div>
        <CardDescription>
          Get professional investment insights powered by AI based on real-time market data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="text-sm font-medium mb-2 block">
            Your Question (Optional)
          </label>
          <Textarea
            placeholder="e.g., Is it a good time to buy Bitcoin? What's the outlook for Ethereum?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-h-[100px] resize-none"
          />
        </div>

        <Button
          onClick={handleGetAdvice}
          disabled={loading || !cryptoData.length}
          className="w-full"
          size="lg"
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Get AI Advice
            </>
          )}
        </Button>

        <AnimatePresence mode="wait">
          {advice && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-4 p-4 bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20"
            >
              <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                AI Analysis
              </h4>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">
                {advice}
              </p>
              <p className="text-xs text-muted-foreground mt-3 italic">
                ⚠️ This advice is for reference only and does not constitute investment advice. Cryptocurrency investments carry risks.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
