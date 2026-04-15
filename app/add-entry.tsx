import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/useAppStore';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { DateInput } from '@/components/date-input';
import { getTodayFormatted } from '@/utils/format';

export default function AddEntryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { workerId } = useLocalSearchParams<{ workerId: string }>();
  const addEntry = useAppStore((s) => s.addEntry);
  const workers = useAppStore((s) => s.workers);

  const worker = workers.find((w) => w.id === workerId);

  const [date, setDate] = useState(getTodayFormatted());
  const [earned, setEarned] = useState('');
  const [taken, setTaken] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    const earnedNum = parseFloat(earned) || 0;
    const takenNum = parseFloat(taken) || 0;

    if (earnedNum === 0 && takenNum === 0) {
      setError('Please enter at least one amount');
      return;
    }
    if (earnedNum < 0 || takenNum < 0) {
      setError('Amounts cannot be negative');
      return;
    }
    if (!workerId) {
      setError('Worker not found');
      return;
    }

    addEntry(workerId, date, earnedNum, takenNum);
    router.back();
  };

  // Validate input to allow only numbers
  const handleAmountChange = (
    text: string,
    setter: (val: string) => void
  ) => {
    // Allow only digits and a single dot
    const cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    const validated =
      parts.length > 2
        ? parts[0] + '.' + parts.slice(1).join('')
        : cleaned;
    setter(validated);
    if (error) setError('');
  };

  if (!worker) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <Ionicons name="alert-circle-outline" size={48} color={Colors.danger} />
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 17,
            color: Colors.text,
          }}
        >
          Worker not found
        </Text>
        <Pressable
          onPress={() => router.back()}
          style={{
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 8,
            backgroundColor: Colors.primary,
          }}
        >
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.white,
            }}
          >
            Go Back
          </Text>
        </Pressable>
      </View>
    );
  }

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
            marginBottom: 24,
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
            Add Daily Record
          </Text>
        </View>

        {/* Worker name badge */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
            marginBottom: 20,
            paddingHorizontal: 12,
            paddingVertical: 8,
            borderRadius: 8,
            borderCurve: 'continuous',
            backgroundColor: `${Colors.primary}10`,
          }}
        >
          <Ionicons name="person" size={16} color={Colors.primary} />
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.primary,
            }}
          >
            {worker.name}
          </Text>
        </View>

        {/* Date picker */}
        <View style={{ gap: 8, marginBottom: 20 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.text,
            }}
          >
            Date:
          </Text>
          <DateInput value={date} onChange={setDate} />
        </View>

        {/* Earned amount */}
        <View style={{ gap: 8, marginBottom: 20 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.text,
            }}
          >
            Earned Amount (₹)
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: Colors.inputBg,
              borderRadius: 10,
              borderCurve: 'continuous',
              paddingHorizontal: 14,
              borderWidth: error ? 1.5 : 0,
              borderColor: error ? Colors.danger : 'transparent',
            }}
          >
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 16,
                color: Colors.textMuted,
                marginRight: 4,
              }}
            >
              ₹
            </Text>
            <TextInput
              value={earned}
              onChangeText={(t) => handleAmountChange(t, setEarned)}
              placeholder="0"
              placeholderTextColor={Colors.textMuted}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                fontFamily: Fonts.medium,
                fontSize: 15,
                color: Colors.text,
                paddingVertical: 14,
              }}
            />
          </View>
        </View>

        {/* Taken amount */}
        <View style={{ gap: 8, marginBottom: 8 }}>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 14,
              color: Colors.text,
            }}
          >
            Taken Amount (₹)
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: Colors.inputBg,
              borderRadius: 10,
              borderCurve: 'continuous',
              paddingHorizontal: 14,
              borderWidth: error ? 1.5 : 0,
              borderColor: error ? Colors.danger : 'transparent',
            }}
          >
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 16,
                color: Colors.textMuted,
                marginRight: 4,
              }}
            >
              ₹
            </Text>
            <TextInput
              value={taken}
              onChangeText={(t) => handleAmountChange(t, setTaken)}
              placeholder="0"
              placeholderTextColor={Colors.textMuted}
              keyboardType="decimal-pad"
              style={{
                flex: 1,
                fontFamily: Fonts.medium,
                fontSize: 15,
                color: Colors.text,
                paddingVertical: 14,
              }}
            />
          </View>
        </View>

        {/* Error */}
        {error ? (
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.danger,
              marginBottom: 8,
            }}
          >
            {error}
          </Text>
        ) : null}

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
              Cancel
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
            })}
          >
            <Text
              style={{
                fontFamily: Fonts.semiBold,
                fontSize: 15,
                color: Colors.white,
              }}
            >
              Save
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
