import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useMoodEntriesStore } from '@/stores/moodEntriesStore';
import { Alert } from '@/utils/alert';
import type { CreateMoodEntryInput } from '@/types/mood_entries';

const MOODS = [
  { value: 'excellent' as const, emoji: '😄', label: 'Excellent' },
  { value: 'good' as const, emoji: '😊', label: 'Good' },
  { value: 'neutral' as const, emoji: '😐', label: 'Neutral' },
  { value: 'low' as const, emoji: '😔', label: 'Low' },
  { value: 'very_low' as const, emoji: '😢', label: 'Very Low' },
];

export default function NewMoodEntryScreen() {
  const router = useRouter();
  const addItem = useMoodEntriesStore(s => s.addItem);
  
  const [mood, setMood] = useState<CreateMoodEntryInput['mood'] | null>(null);
  const [energyLevel, setEnergyLevel] = useState('');
  const [sleepHours, setSleepHours] = useState('');
  const [stressLevel, setStressLevel] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!mood) {
      Alert.alert('Error', 'Please select your mood');
      return;
    }

    setLoading(true);
    try {
      const data: CreateMoodEntryInput = {
        mood,
        entryDate: new Date().toISOString().split('T')[0],
        energyLevel: energyLevel ? parseInt(energyLevel) : undefined,
        sleepHours: sleepHours ? parseFloat(sleepHours) : undefined,
        stressLevel: stressLevel ? parseInt(stressLevel) : undefined,
        notes: notes.trim() || undefined,
      };

      await addItem(data);
      Alert.alert('Success', 'Mood entry created!');
      router.back();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create entry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="bg-teal p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-inverse">
          🧠 Track Your Mood
        </Text>
      </View>

      <ScrollView className="flex-1 p-6">
        <View className="gap-6">
          {/* Mood Selection */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-3">
              How are you feeling? *
            </Text>
            <View className="gap-3">
              {MOODS.map((moodOption) => (
                <TouchableOpacity
                  key={moodOption.value}
                  onPress={() => setMood(moodOption.value)}
                  className={`p-5 border-4 shadow-brutal-sm flex-row items-center ${
                    mood === moodOption.value
                      ? 'bg-primary border-border'
                      : 'bg-surface-elevated border-light'
                  }`}
                >
                  <Text className="text-4xl mr-4">{moodOption.emoji}</Text>
                  <Text className={`text-xl font-bold ${
                    mood === moodOption.value ? 'text-text-inverse' : 'text-text-primary'
                  }`}>
                    {moodOption.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Energy Level */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Energy Level (1-10)
            </Text>
            <TextInput
              value={energyLevel}
              onChangeText={setEnergyLevel}
              placeholder="Enter 1-10"
              keyboardType="number-pad"
              maxLength={2}
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary font-semibold text-lg"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Sleep Hours */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Sleep Hours
            </Text>
            <TextInput
              value={sleepHours}
              onChangeText={setSleepHours}
              placeholder="e.g. 7.5"
              keyboardType="decimal-pad"
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary font-semibold text-lg"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Stress Level */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Stress Level (1-10)
            </Text>
            <TextInput
              value={stressLevel}
              onChangeText={setStressLevel}
              placeholder="Enter 1-10"
              keyboardType="number-pad"
              maxLength={2}
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary font-semibold text-lg"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Notes */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Notes (Optional)
            </Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Any thoughts or observations..."
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Action Buttons */}
          <View className="gap-3 mt-4">
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={loading}
              className={`bg-primary p-5 border-4 border-border shadow-brutal-lg ${loading ? 'opacity-50' : ''}`}
            >
              <Text className="text-center text-xl font-extrabold text-text-inverse">
                {loading ? 'Saving...' : '💾 Save Entry'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.back()}
              disabled={loading}
              className="bg-surface-elevated p-4 border-4 border-light"
            >
              <Text className="text-center font-bold text-text-secondary">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
