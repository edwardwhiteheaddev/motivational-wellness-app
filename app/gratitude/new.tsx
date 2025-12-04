import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useGratitudeEntriesStore } from '@/stores/gratitudeEntriesStore';
import { appendImageToFormData } from '@/utils/fileUpload';
import { Alert } from '@/utils/alert';

export default function NewGratitudeScreen() {
  const router = useRouter();
  const addItem = useGratitudeEntriesStore(s => s.addItem);
  
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('gratitude_entry[title]', title);
      formData.append('gratitude_entry[content]', content);
      formData.append('gratitude_entry[entry_date]', new Date().toISOString().split('T')[0]);

      if (imageUri) {
        await appendImageToFormData(formData, 'gratitude_entry[image]', { uri: imageUri }, 'photo.jpg');
      }

      await addItem(formData);
      Alert.alert('Success', 'Gratitude entry created!');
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
      <View className="bg-secondary p-6 border-b-4 border-border shadow-brutal">
        <Text className="text-3xl font-extrabold text-text-primary">
          ✨ New Gratitude Entry
        </Text>
      </View>

      <ScrollView className="flex-1 p-6">
        <View className="gap-6">
          {/* Title Input */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Title
            </Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What are you grateful for?"
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary font-semibold"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Content Input */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Details
            </Text>
            <TextInput
              value={content}
              onChangeText={setContent}
              placeholder="Describe what you're grateful for..."
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              className="bg-surface-elevated p-4 border-4 border-border rounded-lg text-text-primary"
              placeholderTextColor="hsl(0, 0%, 45%)"
            />
          </View>

          {/* Image Upload */}
          <View>
            <Text className="text-lg font-bold text-text-primary mb-2">
              Add Photo (Optional)
            </Text>
            
            {imageUri ? (
              <View>
                <Image 
                  source={{ uri: imageUri }} 
                  className="w-full h-64 rounded-lg border-4 border-border mb-3"
                  resizeMode="cover"
                />
                <TouchableOpacity
                  onPress={() => setImageUri(null)}
                  className="bg-danger p-3 border-3 border-border shadow-brutal-sm"
                >
                  <Text className="text-center font-bold text-text-inverse">
                    Remove Photo
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                onPress={pickImage}
                className="bg-teal p-6 border-4 border-light rounded-lg items-center"
              >
                <Text className="text-4xl mb-2">📸</Text>
                <Text className="font-bold text-text-inverse text-lg">
                  Add a Photo
                </Text>
              </TouchableOpacity>
            )}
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
