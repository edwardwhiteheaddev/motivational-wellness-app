import React, { useCallback, useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useMoodEntriesStore } from '@/stores/moodEntriesStore';
import { moodEntriesService } from '@/services/mood_entries';
import type { MoodStats } from '@/types/mood_entries';

const MOOD_EMOJIS: Record<string, string> = {
  excellent: '😄',
  good: '😊',
  neutral: '😐',
  low: '😔',
  very_low: '😢',
};

const MOOD_LABELS: Record<string, string> = {
  excellent: 'Excellent',
  good: 'Good',
  neutral: 'Neutral',
  low: 'Low',
  very_low: 'Very Low',
};

export default function MoodTrackerScreen() {
  const router = useRouter();
  const { items, loading, fetchAll } = useMoodEntriesStore();
  const [stats, setStats] = useState<MoodStats | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    await Promise.all([
      fetchAll(),
      loadStats()
    ]);
  }, [fetchAll]);

  const loadStats = async () => {
    try {
      const data = await moodEntriesService.getStats(7); // 7 days
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  useEffect(() => {
    loadData();
  }, [loadData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="bg-teal p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-inverse mb-2">
          🧠 Mental Health Tracker
        </Text>
        <Text className="text-base text-text-inverse">
          Track your daily wellbeing
        </Text>
      </View>

      <ScrollView
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="p-6 gap-6">
          {/* Add New Button */}
          <Link href="/mood/new" asChild>
            <TouchableOpacity className="bg-primary p-5 border-4 border-border shadow-brutal-lg">
              <Text className="text-center text-xl font-extrabold text-text-inverse">
                + Track Today's Mood
              </Text>
            </TouchableOpacity>
          </Link>

          {/* Stats Card */}
          {stats && stats.totalEntries > 0 ? (
            <View className="bg-success-bg p-6 border-4 border-border shadow-brutal">
              <Text className="text-2xl font-bold text-text-primary mb-4">
                📊 Your 7-Day Summary
              </Text>

              <View className="gap-3">
                <View className="flex-row justify-between">
                  <Text className="text-text-secondary font-semibold">Total Entries:</Text>
                  <Text className="text-text-primary font-bold">{stats.totalEntries}</Text>
                </View>

                {stats.avgEnergyLevel ? (
                  <View className="flex-row justify-between">
                    <Text className="text-text-secondary font-semibold">Avg Energy:</Text>
                    <Text className="text-text-primary font-bold">{stats.avgEnergyLevel}/10</Text>
                  </View>
                ) : null}

                {stats.avgSleepHours ? (
                  <View className="flex-row justify-between">
                    <Text className="text-text-secondary font-semibold">Avg Sleep:</Text>
                    <Text className="text-text-primary font-bold">{stats.avgSleepHours} hours</Text>
                  </View>
                ) : null}

                {stats.avgStressLevel ? (
                  <View className="flex-row justify-between">
                    <Text className="text-text-secondary font-semibold">Avg Stress:</Text>
                    <Text className="text-text-primary font-bold">{stats.avgStressLevel}/10</Text>
                  </View>
                ) : null}
              </View>

              {/* Mood Distribution */}
              {stats.moodDistribution && Object.keys(stats.moodDistribution).length > 0 ? (
                <View className="mt-4 pt-4 border-t-2 border-border-light">
                  <Text className="text-lg font-bold text-text-primary mb-3">
                    Mood Distribution:
                  </Text>
                  <View className="gap-2">
                    {Object.entries(stats.moodDistribution).map(([mood, count]) => (
                      <View key={mood} className="flex-row items-center">
                        <Text className="text-2xl mr-3">{MOOD_EMOJIS[mood]}</Text>
                        <Text className="flex-1 text-text-secondary font-semibold">
                          {MOOD_LABELS[mood] || mood}
                        </Text>
                        <Text className="text-text-primary font-bold">
                          {count}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
              ) : null}
            </View>
          ) : null}

          {/* Recent Entries */}
          <View>
            <Text className="text-xl font-bold text-text-primary mb-3">
              Recent Entries
            </Text>

            {loading && items.length === 0 ? (
              <Text className="text-center text-text-muted py-8">Loading...</Text>
            ) : items.length === 0 ? (
              <View className="bg-surface-tinted p-8 border-4 border-light rounded-lg items-center">
                <Text className="text-4xl mb-4">🌈</Text>
                <Text className="text-lg font-bold text-text-primary mb-2">
                  Start Tracking Your Wellbeing
                </Text>
                <Text className="text-center text-text-secondary">
                  Record your mood and mental state daily
                </Text>
              </View>
            ) : (
              <View className="gap-4">
                {items.map((entry) => (
                  <TouchableOpacity
                    key={entry.id}
                    onPress={() => router.push(`/mood/${entry.id}`)}
                    className="bg-surface-elevated p-5 border-4 border-border shadow-brutal"
                  >
                    <View className="flex-row items-center justify-between mb-3">
                      <View className="flex-row items-center">
                        <Text className="text-4xl mr-3">{MOOD_EMOJIS[entry.mood]}</Text>
                        <View>
                          <Text className="text-lg font-bold text-text-primary">
                            {MOOD_LABELS[entry.mood]}
                          </Text>
                          <Text className="text-sm text-text-muted">
                            {new Date(entry.entryDate).toLocaleDateString()}
                          </Text>
                        </View>
                      </View>
                    </View>

                    <View className="flex-row flex-wrap gap-2">
                      {entry.energyLevel ? (
                        <View className="bg-teal/20 px-3 py-1 rounded-full border-2 border-teal">
                          <Text className="text-sm font-semibold text-text-primary">
                            ⚡ Energy: {entry.energyLevel}/10
                          </Text>
                        </View>
                      ) : null}
                      {entry.sleepHours ? (
                        <View className="bg-primary/20 px-3 py-1 rounded-full border-2 border-primary">
                          <Text className="text-sm font-semibold text-text-primary">
                            😴 Sleep: {entry.sleepHours}h
                          </Text>
                        </View>
                      ) : null}
                      {entry.stressLevel ? (
                        <View className="bg-orange/20 px-3 py-1 rounded-full border-2 border-orange">
                          <Text className="text-sm font-semibold text-text-primary">
                            😌 Stress: {entry.stressLevel}/10
                          </Text>
                        </View>
                      ) : null}
                    </View>

                    {entry.notes ? (
                      <Text className="text-text-secondary mt-3" numberOfLines={2}>
                        {entry.notes}
                      </Text>
                    ) : null}
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
