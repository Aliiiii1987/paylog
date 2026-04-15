import { useState } from 'react';
import { View, Text, Pressable, Alert, Modal } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { formatCurrency, formatDisplayDate } from '@/utils/format';

interface EntryCardProps {
  entryNumber: number;
  date: string; // DD.MM.YYYY
  earned: number;
  taken: number;
  onDelete: () => void;
  onEdit: () => void;
}

export function EntryCard({ entryNumber, date, earned, taken, onDelete, onEdit }: EntryCardProps) {
  const net = earned - taken;
  const netColor = net > 0 ? Colors.success : net < 0 ? Colors.danger : Colors.settled;
  const netPrefix = net > 0 ? '+ ' : net < 0 ? '- ' : '';
  const netDisplay = `${netPrefix}${formatCurrency(Math.abs(net))}`;

  const [menuVisible, setMenuVisible] = useState(false);

  const handleLongPress = () => {
    setMenuVisible(true);
  };

  const handleDelete = () => {
    setMenuVisible(false);
    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      const confirmed = window.confirm('Удалить эту запись?');
      if (confirmed) onDelete();
    } else {
      Alert.alert(
        'Удалить запись',
        'Вы уверены, что хотите удалить эту запись?',
        [
          { text: 'Отмена', style: 'cancel' },
          { text: 'Удалить', style: 'destructive', onPress: onDelete },
        ]
      );
    }
  };

  const handleEdit = () => {
    setMenuVisible(false);
    onEdit();
  };

  return (
    <>
      <Pressable
        onLongPress={handleLongPress}
        onPress={handleLongPress}
        style={({ pressed }) => ({
          backgroundColor: Colors.card,
          borderRadius: 12,
          borderCurve: 'continuous',
          padding: 14,
          boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
          opacity: pressed ? 0.9 : 1,
        })}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
          }}
        >
          {/* Left side */}
          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View
                style={{
                  backgroundColor: `${Colors.primary}15`,
                  paddingHorizontal: 7,
                  paddingVertical: 2,
                  borderRadius: 5,
                  borderCurve: 'continuous',
                }}
              >
                <Text
                  style={{
                    fontFamily: Fonts.bold,
                    fontSize: 11,
                    color: Colors.primary,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  №{entryNumber}
                </Text>
              </View>
              <Text
                style={{
                  fontFamily: Fonts.bold,
                  fontSize: 15,
                  color: Colors.text,
                }}
              >
                {formatDisplayDate(date)}
              </Text>
            </View>
            <Text
              selectable
              style={{
                fontFamily: Fonts.regular,
                fontSize: 13,
                color: Colors.textSecondary,
              }}
            >
              Заработано: {formatCurrency(earned)}
            </Text>
            <Text
              selectable
              style={{
                fontFamily: Fonts.regular,
                fontSize: 13,
                color: Colors.textSecondary,
              }}
            >
              Взято: {formatCurrency(taken)}
            </Text>
          </View>

          {/* Right side - net */}
          <View style={{ alignItems: 'flex-end', gap: 4 }}>
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 12,
                color: Colors.textMuted,
              }}
            >
              Итого:
            </Text>
            <Text
              selectable
              style={{
                fontFamily: Fonts.bold,
                fontSize: 17,
                color: netColor,
                fontVariant: ['tabular-nums'],
              }}
            >
              {netDisplay}
            </Text>
          </View>
        </View>
      </Pressable>

      {/* Action menu modal */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <Pressable
          style={{
            flex: 1,
            backgroundColor: Colors.overlay,
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => setMenuVisible(false)}
        >
          <Pressable
            onPress={(e) => e.stopPropagation()}
            style={{
              backgroundColor: Colors.card,
              borderRadius: 14,
              borderCurve: 'continuous',
              width: 260,
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
            }}
          >
            {/* Header */}
            <View
              style={{
                paddingHorizontal: 16,
                paddingVertical: 14,
                borderBottomWidth: 1,
                borderBottomColor: Colors.border,
                backgroundColor: Colors.background,
              }}
            >
              <Text
                style={{
                  fontFamily: Fonts.semiBold,
                  fontSize: 14,
                  color: Colors.text,
                  textAlign: 'center',
                }}
              >
                Запись №{entryNumber} — {formatDisplayDate(date)}
              </Text>
            </View>

            {/* Edit action */}
            <Pressable
              onPress={handleEdit}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: pressed ? Colors.background : 'transparent',
                borderBottomWidth: 1,
                borderBottomColor: Colors.border,
              })}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  backgroundColor: `${Colors.primary}12`,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="pencil-outline" size={16} color={Colors.primary} />
              </View>
              <Text
                style={{
                  fontFamily: Fonts.medium,
                  fontSize: 15,
                  color: Colors.text,
                }}
              >
                Редактировать
              </Text>
            </Pressable>

            {/* Delete action */}
            <Pressable
              onPress={handleDelete}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                paddingHorizontal: 16,
                paddingVertical: 14,
                backgroundColor: pressed ? Colors.dangerLight : 'transparent',
              })}
            >
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 8,
                  borderCurve: 'continuous',
                  backgroundColor: Colors.dangerLight,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="trash-outline" size={16} color={Colors.danger} />
              </View>
              <Text
                style={{
                  fontFamily: Fonts.medium,
                  fontSize: 15,
                  color: Colors.danger,
                }}
              >
                Удалить
              </Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
