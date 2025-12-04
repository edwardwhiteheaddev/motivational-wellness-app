import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { Link } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { useGratitudeEntriesStore } from '@/stores/gratitudeEntriesStore';
import { quotesService } from '@/services/quotes';
import type { Quote } from '@/types/quotes';

export default function DashboardScreen() {
  const { user } = useAuth();
  const { items: gratitudeEntries, loading, fetchAll } = useGratitudeEntriesStore();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    await Promise.all([
      fetchAll(),
      loadRandomQuote()
    ]);
  }, [fetchAll]);

  const loadRandomQuote = async () => {
    try {
      const randomQuote = await quotesService.getRandom();
      setQuote(randomQuote);
    } catch (error) {
      console.error('Failed to load quote:', error);
    }
  };

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [loadData, user]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const latestGratitude = gratitudeEntries[0];

  return (
    <ScrollView
      className="flex-1 bg-surface"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* Header */}
      <View className="bg-primary p-8 border-b-6 border-border shadow-brutal-lg">
        <Text className="text-4xl font-extrabold text-text-inverse mb-2">
          ✨ MotivateME
        </Text>
        <Text className="text-lg text-text-inverse">
          {user ? `Welcome back, ${user.email}!` : 'Your Mental Wellness Companion'}
        </Text>
      </View>

      <View className="p-6 gap-6">
        {/* Today's Gratitude */}
        <View className="bg-secondary p-6 border-4 border-border shadow-brutal">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-row items-center">
              <Text className="text-3xl mr-3">🙏</Text>
              <Text className="text-2xl font-bold text-text-primary">
                Today's Gratitude
              </Text>
            </View>
            <Link href="/gratitude" asChild>
              <TouchableOpacity className="bg-primary px-4 py-2 border-3 border-border shadow-brutal-sm">
                <Text className="font-bold text-text-inverse">View All</Text>
              </TouchableOpacity>
            </Link>
          </View>

          {loading ? (
            <Text className="text-text-secondary italic">Loading...</Text>
          ) : latestGratitude ? (
            <View className="bg-surface p-4 border-3 border-border rounded-lg">
              {latestGratitude.imageUrl ? (
                <Image
                  source={{ uri: latestGratitude.imageUrl }}
                  className="w-full h-48 rounded-lg mb-3"
                  resizeMode="cover"
                />
              ) : null}
              <Text className="font-bold text-text-primary mb-2">
                {latestGratitude.title}
              </Text>
              <Text className="text-text-secondary">
                {latestGratitude.content}
              </Text>
            </View>
          ) : (
            <Link href="/gratitude/new" asChild>
              <TouchableOpacity className="bg-surface p-6 border-3 border-light rounded-lg items-center">
                <Text className="text-text-muted mb-2">No gratitude entries yet</Text>
                <Text className="font-bold text-primary">+ Add Your First Entry</Text>
              </TouchableOpacity>
            </Link>
          )}
        </View>

        {/* Daily Quote */}
        <View className="bg-accent p-6 border-4 border-border shadow-brutal">
          <View className="flex-row items-center mb-4">
            <Text className="text-3xl mr-3">💪</Text>
            <Text className="text-2xl font-bold text-text-inverse">
              Daily Motivation
            </Text>
          </View>

          {quote ? (
            <View className="bg-surface p-6 border-3 border-border rounded-lg">
              <Text className="text-lg font-bold text-text-primary mb-3">
                "{quote.content}"
              </Text>
              <Text className="text-sm text-text-muted">
                — {quote.author}
              </Text>
            </View>
          ) : (
            <Text className="text-text-inverse italic">Loading quote...</Text>
          )}

          <TouchableOpacity
            onPress={loadRandomQuote}
            className="mt-4 bg-primary px-6 py-3 border-3 border-border shadow-brutal-sm"
          >
            <Text className="text-center font-bold text-text-inverse">
              🔄 Get New Quote
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="gap-4">
          <Text className="text-xl font-bold text-text-primary mb-2">
            Quick Actions
          </Text>

          <Link href="/gratitude/new" asChild>
            <TouchableOpacity className="bg-teal p-5 border-4 border-border shadow-brutal flex-row items-center">
              <Text className="text-3xl mr-4">📝</Text>
              <Text className="text-lg font-bold text-text-inverse">
                Add Gratitude Entry
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/mood/new" asChild>
            <TouchableOpacity className="bg-orange p-5 border-4 border-border shadow-brutal flex-row items-center">
              <Text className="text-3xl mr-4">🧠</Text>
              <Text className="text-lg font-bold text-text-inverse">
                Track Your Mood
              </Text>
            </TouchableOpacity>
          </Link>

          <Link href="/quotes" asChild>
            <TouchableOpacity className="bg-primary p-5 border-4 border-border shadow-brutal flex-row items-center">
              <Text className="text-3xl mr-4">💫</Text>
              <Text className="text-lg font-bold text-text-inverse">
                Browse Quotes
              </Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </ScrollView>
  );
}
