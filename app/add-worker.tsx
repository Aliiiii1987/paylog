import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/useAppStore';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';

export default function AddWorkerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const addWorker = useAppStore((s) => s.addWorker);

  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Введите имя работника');
      return;
    }
    if (trimmed.length < 2) {
      setError('Имя должно содержать минимум 2 символа');
      return;
    }
    addWorker(trimmed);
    router.back();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding">
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          padding: 20,
          paddingBottom: insets.bottom + 20,
        }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 28,
            gap: 12,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            hitSlop={12}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: Colors.background,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={20} color={Colors.text} />
          </Pressable>
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 20,
              color: Colors.text,
              flex: 1,
            }}
          >
            Добавить работника
          </Text>
        </View>

        {/* Name input */}
        <View style={{ gap: 8, marginBottom: 8 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.text,
            }}
          >
            Имя работника:
          </Text>
          <TextInput
            value={name}
            onChangeText={(text) => {
              setName(text);
              if (error) setError('');
            }}
            placeholder="напр. Мурат Аманов"
            placeholderTextColor={Colors.textMuted}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSave}
            style={{
              fontFamily: Fonts.medium,
              fontSize: 15,
              color: Colors.text,
              backgroundColor: Colors.inputBg,
              borderRadius: 10,
              borderCurve: 'continuous',
              paddingHorizontal: 14,
              paddingVertical: 14,
              borderWidth: error ? 1.5 : 0,
              borderColor: error ? Colors.danger : 'transparent',
            }}
          />
          {error ? (
            <Text
              style={{
                fontFamily: Fonts.regular,
                fontSize: 13,
                color: Colors.danger,
              }}
            >
              {error}
            </Text>
          ) : null}
        </View>

        <View style={{ flex: 1 }} />

        {/* Buttons */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 15,
              borderRadius: 10,
              borderCurve: 'continuous',
              backgroundColor: pressed ? '#D1D5DB' : Colors.textSecondary,
              alignItems: 'center',
            })}
          >
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 15,
                color: Colors.white,
              }}
            >
              Отмена
            </Text>
          </Pressable>
          <Pressable
            onPress={handleSave}
            style={({ pressed }) => ({
              flex: 1,
              paddingVertical: 15,
              borderRadius: 10,
              borderCurve: 'continuous',
              backgroundColor: pressed ? Colors.primaryLight : Colors.primary,
              alignItems: 'center',
              opacity: !name.trim() ? 0.6 : 1,
            })}
          >
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 15,
                color: Colors.white,
              }}
            >
              Сохранить
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
