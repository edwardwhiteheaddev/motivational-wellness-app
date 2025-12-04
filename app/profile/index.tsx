import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import { Alert } from '@/utils/alert';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/sign-in');
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="bg-primary p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-inverse mb-2">
          👤 Profile & Settings
        </Text>
        <Text className="text-base text-text-inverse">
          Manage your account
        </Text>
      </View>

      <ScrollView className="flex-1 p-6">
        <View className="gap-6">
          {/* User Info Card */}
          <View className="bg-surface-elevated p-6 border-4 border-border shadow-brutal">
            <Text className="text-2xl font-bold text-text-primary mb-4">
              Account Information
            </Text>
            <View className="gap-3">
              <View>
                <Text className="text-sm font-bold text-text-muted uppercase mb-1">
                  Email
                </Text>
                <Text className="text-lg text-text-primary">
                  {user?.email || 'Not available'}
                </Text>
              </View>
            </View>
          </View>

          {/* Quick Stats */}
          <View className="bg-success-bg p-6 border-4 border-border shadow-brutal">
            <Text className="text-2xl font-bold text-text-primary mb-3">
              📊 Your Activity
            </Text>
            <Text className="text-text-secondary">
              View your gratitude entries and mood tracking history from their respective sections.
            </Text>
          </View>

          {/* Settings Options */}
          <View className="gap-4">
            <Text className="text-xl font-bold text-text-primary">
              Settings
            </Text>

            <TouchableOpacity 
              onPress={() => router.push('/gratitude')}
              className="bg-secondary p-5 border-4 border-border shadow-brutal flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <Text className="text-3xl mr-4">🙏</Text>
                <Text className="text-lg font-bold text-text-primary">
                  My Gratitude Entries
                </Text>
              </View>
              <Text className="text-2xl">→</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => router.push('/mood')}
              className="bg-teal p-5 border-4 border-border shadow-brutal flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <Text className="text-3xl mr-4">🧠</Text>
                <Text className="text-lg font-bold text-text-primary">
                  My Mood Tracker
                </Text>
              </View>
              <Text className="text-2xl">→</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => router.push('/quotes')}
              className="bg-accent p-5 border-4 border-border shadow-brutal flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                <Text className="text-3xl mr-4">💪</Text>
                <Text className="text-lg font-bold text-text-primary">
                  Motivational Quotes
                </Text>
              </View>
              <Text className="text-2xl">→</Text>
            </TouchableOpacity>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-danger p-5 border-4 border-border shadow-brutal-lg mt-4"
          >
            <Text className="text-center text-xl font-extrabold text-text-inverse">
              🚪 Logout
            </Text>
          </TouchableOpacity>

          {/* App Info */}
          <View className="bg-surface-tinted p-6 border-4 border-light rounded-lg mt-4">
            <Text className="text-center text-lg font-bold text-text-primary mb-2">
              ✨ MotivateME
            </Text>
            <Text className="text-center text-text-secondary text-sm">
              Your all-in-one mental wellness companion
            </Text>
            <Text className="text-center text-text-muted text-xs mt-2">
              Version 1.0.0
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
