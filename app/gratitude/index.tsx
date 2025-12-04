import React, { useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, RefreshControl } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useGratitudeEntriesStore } from '@/stores/gratitudeEntriesStore';

export default function GratitudeListScreen() {
  const router = useRouter();
  const { items, loading, fetchAll } = useGratitudeEntriesStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    fetchAll();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchAll();
    setRefreshing(false);
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="bg-secondary p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-primary mb-2">
          🙏 Gratitude Journal
        </Text>
        <Text className="text-base text-text-secondary">
          Your daily moments of thankfulness
        </Text>
      </View>

      <ScrollView 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View className="p-6 gap-4">
          {/* Add New Button */}
          <Link href="/gratitude/new" asChild>
            <TouchableOpacity className="bg-primary p-5 border-4 border-border shadow-brutal-lg">
              <Text className="text-center text-xl font-extrabold text-text-inverse">
                + Add New Gratitude Entry
              </Text>
            </TouchableOpacity>
          </Link>

          {/* Entries List */}
          {loading && items.length === 0 ? (
            <Text className="text-center text-text-muted py-8">Loading...</Text>
          ) : items.length === 0 ? (
            <View className="bg-surface-tinted p-8 border-4 border-light rounded-lg items-center">
              <Text className="text-4xl mb-4">🌟</Text>
              <Text className="text-lg font-bold text-text-primary mb-2">
                Start Your Gratitude Journey
              </Text>
              <Text className="text-center text-text-secondary">
                Record what you're grateful for each day
              </Text>
            </View>
          ) : (
            items.map((entry) => (
              <TouchableOpacity
                key={entry.id}
                onPress={() => router.push(`/gratitude/${entry.id}`)}
                className="bg-surface-elevated p-5 border-4 border-border shadow-brutal"
              >
                {entry.imageUrl ? (
                  <Image 
                    source={{ uri: entry.imageUrl }} 
                    className="w-full h-48 rounded-lg mb-3 border-3 border-border"
                    resizeMode="cover"
                  />
                ) : null}
                
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-lg font-bold text-text-primary flex-1">
                    {entry.title}
                  </Text>
                  <Text className="text-sm text-text-muted">
                    {new Date(entry.entryDate).toLocaleDateString()}
                  </Text>
                </View>
                
                <Text className="text-text-secondary" numberOfLines={3}>
                  {entry.content}
                </Text>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </View>
  );
}
