import { useState, useCallback } from 'react';
import { View, Text, Pressable, Modal } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { formatDisplayDate, dateToFormatted } from '@/utils/format';

const MONTHS_SHORT = [
  'Янв', 'Фев', 'Мар', 'Апр', 'Май', 'Июн',
  'Июл', 'Авг', 'Сен', 'Окт', 'Ноя', 'Дек',
];

interface DateInputProps {
  value: string; // DD.MM.YYYY
  onChange: (value: string) => void;
}

export function DateInput({ value, onChange }: DateInputProps) {
  const [visible, setVisible] = useState(false);
  const [dd, mm, yyyy] = value.split('.').map(Number);
  const [tempYear, setTempYear] = useState(yyyy);
  const [tempMonth, setTempMonth] = useState(mm - 1);

  const openPicker = useCallback(() => {
    setTempYear(yyyy);
    setTempMonth(mm - 1);
    setVisible(true);
  }, [yyyy, mm]);

  const daysInMonth = new Date(tempYear, tempMonth + 1, 0).getDate();

  const selectDay = useCallback(
    (day: number) => {
      const newDate = dateToFormatted(new Date(tempYear, tempMonth, day));
      onChange(newDate);
      setVisible(false);
    },
    [tempYear, tempMonth, onChange]
  );

  return (
    <>
      <Pressable
        onPress={openPicker}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: Colors.inputBg,
          borderRadius: 10,
          borderCurve: 'continuous',
          paddingHorizontal: 14,
          paddingVertical: 14,
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.medium,
            fontSize: 15,
            color: Colors.text,
          }}
        >
          {formatDisplayDate(value)}
        </Text>
        <Ionicons name="calendar-outline" size={20} color={Colors.textSecondary} />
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
              width: 320,
              maxHeight: 480,
              boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
            }}
          >
            {/* Year & Month navigator */}
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 12,
              }}
            >
              <Pressable
                onPress={() => {
                  if (tempMonth === 0) {
                    setTempMonth(11);
                    setTempYear((y) => y - 1);
                  } else {
                    setTempMonth((m) => m - 1);
                  }
                }}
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
                  fontSize: 16,
                  color: Colors.text,
                }}
              >
                {MONTHS_SHORT[tempMonth]} {tempYear}
              </Text>
              <Pressable
                onPress={() => {
                  if (tempMonth === 11) {
                    setTempMonth(0);
                    setTempYear((y) => y + 1);
                  } else {
                    setTempMonth((m) => m + 1);
                  }
                }}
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

            {/* Day headers — Russian (Пн Вт Ср Чт Пт Сб Вс), but calendar starts Sunday */}
            <View
              style={{
                flexDirection: 'row',
                marginBottom: 8,
              }}
            >
              {['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'].map((d) => (
                <View key={d} style={{ flex: 1, alignItems: 'center' }}>
                  <Text
                    style={{
                      fontFamily: Fonts.medium,
                      fontSize: 12,
                      color: Colors.textMuted,
                    }}
                  >
                    {d}
                  </Text>
                </View>
              ))}
            </View>

            {/* Days grid */}
            <DayGrid
              daysInMonth={daysInMonth}
              year={tempYear}
              month={tempMonth}
              selectedDay={tempYear === yyyy && tempMonth === mm - 1 ? dd : -1}
              onSelect={selectDay}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

function DayGrid({
  daysInMonth,
  year,
  month,
  selectedDay,
  onSelect,
}: {
  daysInMonth: number;
  year: number;
  month: number;
  selectedDay: number;
  onSelect: (day: number) => void;
}) {
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const cells: (number | null)[] = [];

  // Add empty cells for offset
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  // Pad to complete last row
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const rows: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }

  return (
    <View style={{ gap: 4 }}>
      {rows.map((row, ri) => (
        <View key={ri} style={{ flexDirection: 'row' }}>
          {row.map((day, ci) => {
            const isSelected = day === selectedDay;
            return (
              <Pressable
                key={ci}
                onPress={day ? () => onSelect(day) : undefined}
                style={{
                  flex: 1,
                  aspectRatio: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  backgroundColor: isSelected ? Colors.primary : 'transparent',
                }}
              >
                {day ? (
                  <Text
                    style={{
                      fontFamily: isSelected ? Fonts.semiBold : Fonts.regular,
                      fontSize: 14,
                      color: isSelected ? Colors.white : Colors.text,
                    }}
                  >
                    {day}
                  </Text>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}
