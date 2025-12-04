import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Share, Dimensions } from 'react-native';
import { quotesService } from '@/services/quotes';
import type { Quote } from '@/types/quotes';

//const { width } = Dimensions.get('window');

export default function QuotesScreen() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const loadRandomQuote = async () => {
    setLoading(true);
    try {
      const randomQuote = await quotesService.getRandom();
      setQuote(randomQuote);
      setQuoteIndex(prev => prev + 1);
    } catch (error) {
      console.error('Failed to load quote:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRandomQuote();
  }, []);

  const handleShare = async () => {
    if (!quote) return;

    try {
      await Share.share({
        message: `"${quote.content}"\n\n— ${quote.author}\n\nShared from MotivateME ✨`,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const getColorForIndex = (index: number) => {
    const colors = [
      'bg-primary',
      'bg-accent',
      'bg-teal',
      'bg-orange',
      'bg-secondary',
    ];
    return colors[index % colors.length];
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="bg-primary p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-inverse mb-2">
          💪 Daily Motivation
        </Text>
        <Text className="text-base text-text-inverse">
          Swipe for inspiration
        </Text>
      </View>

      {/* Quote Card */}
      <View className="flex-1 justify-center p-6">
        {loading && !quote ? (
          <View className="bg-surface-tinted p-8 border-4 border-light rounded-xl items-center">
            <Text className="text-2xl mb-4">✨</Text>
            <Text className="text-text-muted">Loading inspiration...</Text>
          </View>
        ) : quote ? (
          <View className={`${getColorForIndex(quoteIndex)} p-8 border-6 border-border shadow-brutal-xl rounded-2xl`}>
            {/* Quote Content */}
            <View className="mb-8">
              <Text className="text-3xl font-extrabold text-text-inverse leading-tight mb-6">
                "{quote.content}"
              </Text>
              <View className="flex-row items-center">
                <View className="h-1 w-12 bg-text-inverse mr-3" />
                <Text className="text-xl font-bold text-text-inverse">
                  {quote.author}
                </Text>
              </View>
            </View>

            {/* Category Badge */}
            {quote.category ? (
              <View className="bg-surface/20 px-4 py-2 self-start rounded-full border-2 border-text-inverse mb-6">
                <Text className="text-sm font-bold text-text-inverse uppercase">
                  {quote.category}
                </Text>
              </View>
            ) : null}

            {/* Action Buttons */}
            <View className="gap-3">
              <TouchableOpacity
                onPress={handleShare}
                className="bg-surface p-4 border-4 border-border shadow-brutal-sm flex-row items-center justify-center"
              >
                <Text className="text-2xl mr-3">📤</Text>
                <Text className="font-bold text-text-primary text-lg">
                  Share This Quote
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={loadRandomQuote}
                disabled={loading}
                className={`bg-text-inverse p-4 border-4 border-border shadow-brutal-sm flex-row items-center justify-center ${loading ? 'opacity-50' : ''}`}
              >
                <Text className="text-2xl mr-3">🔄</Text>
                <Text className="font-bold text-text-primary text-lg">
                  {loading ? 'Loading...' : 'Next Quote'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </View>

      {/* Swipe Instructions */}
      <View className="p-6 items-center">
        <View className="bg-surface-tinted px-6 py-3 border-3 border-light rounded-full">
          <Text className="text-text-muted font-semibold">
            Tap "Next Quote" for more inspiration
          </Text>
        </View>
      </View>
    </View>
  );
}
