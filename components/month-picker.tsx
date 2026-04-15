import { useState, useCallback } from 'react';
import { View, Text, Pressable, Modal, FlatList } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const SHORT_MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

interface MonthPickerProps {
  value: string; // "YYYY-MM"
  onChange: (value: string) => void;
  variant?: 'light' | 'dark';
}

export function MonthPicker({ value, onChange, variant = 'light' }: MonthPickerProps) {
  const [visible, setVisible] = useState(false);
  const [year, month] = value.split('-').map(Number);
  const [tempYear, setTempYear] = useState(year);

  const displayLabel = `${SHORT_MONTHS[month - 1]} ${year}`;

  const isLight = variant === 'light';
  const pillBg = isLight ? Colors.white : 'rgba(255,255,255,0.15)';
  const pillText = isLight ? Colors.text : Colors.white;
  const pillBorder = isLight ? Colors.border : 'rgba(255,255,255,0.3)';

  const openPicker = useCallback(() => {
    setTempYear(year);
    setVisible(true);
  }, [year]);

  const selectMonth = useCallback(
    (m: number) => {
      const newValue = `${tempYear}-${String(m + 1).padStart(2, '0')}`;
      onChange(newValue);
      setVisible(false);
    },
    [tempYear, onChange]
  );

  return (
    <>
      <Pressable
        onPress={openPicker}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 6,
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 20,
          backgroundColor: pillBg,
          borderWidth: 1,
          borderColor: pillBorder,
          borderCurve: 'continuous',
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 14,
            color: pillText,
          }}
        >
          {displayLabel}
        </Text>
        <Ionicons name="chevron-down" size={14} color={pillText} />
      </Pressable>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: Colors.overlay,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setVisible(false)}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: Colors.card,
              borderRadius: 16,
              borderCurve: 'continuous',
              padding: 20,
              width: 300,
              maxHeight: 420,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            }}
          >
            {/* Year navigator */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <Pressable
                onPress={() => setTempYear((y) => y - 1)}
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
                <Ionicons name="chevron-back" size={18} color={Colors.text} />
              </Pressable>
              <Text
                style={{
                  fontFamily: Fonts.bold,
                  fontSize: 18,
                  color: Colors.text,
                }}
              >
                {tempYear}
              </Text>
              <Pressable
                onPress={() => setTempYear((y) => y + 1)}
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
                <Ionicons name="chevron-forward" size={18} color={Colors.text} />
              </Pressable>
            </View>

            {/* Month grid */}
            <FlatList
              data={MONTHS}
              numColumns={3}
              scrollEnabled={false}
              contentContainerStyle={{ gap: 8 }}
              columnWrapperStyle={{ gap: 8 }}
              keyExtractor={(_, i) => String(i)}
              renderItem={({ item, index }) => {
                const isSelected =
                  tempYear === year && index === month - 1;
                return (
                  <Pressable
                    onPress={() => selectMonth(index)}
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      borderRadius: 10,
                      borderCurve: 'continuous',
                      backgroundColor: isSelected
                        ? Colors.primary
                        : Colors.background,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontFamily: isSelected ? Fonts.semiBold : Fonts.medium,
                        fontSize: 13,
                        color: isSelected ? Colors.white : Colors.text,
                      }}
                    >
                      {SHORT_MONTHS[index]}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
