import { View, Text, Pressable, Alert } from 'react-native';

import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { formatCurrency, formatDisplayDate } from '@/utils/format';

interface EntryCardProps {
  date: string; // DD.MM.YYYY
  earned: number;
  taken: number;
  onDelete: () => void;
}

export function EntryCard({ date, earned, taken, onDelete }: EntryCardProps) {
  const net = earned - taken;
  const netColor = net > 0 ? Colors.success : net < 0 ? Colors.danger : Colors.settled;
  const netPrefix = net > 0 ? '+ ' : net < 0 ? '- ' : '';
  const netDisplay = `${netPrefix}${formatCurrency(Math.abs(net))}`;

  const handleLongPress = () => {
    if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
      const confirmed = window.confirm('Delete this entry?');
      if (confirmed) onDelete();
    } else {
      Alert.alert(
        'Delete Entry',
        'Are you sure you want to delete this entry?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: onDelete },
        ]
      );
    }
  };

  return (
    <Pressable
      onLongPress={handleLongPress}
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
          <Text
            style={{
              fontFamily: Fonts.bold,
              fontSize: 15,
              color: Colors.text,
            }}
          >
            {formatDisplayDate(date)}
          </Text>
          <Text
            selectable
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.textSecondary,
            }}
          >
            Earned: {formatCurrency(earned)}
          </Text>
          <Text
            selectable
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.textSecondary,
            }}
          >
            Taken: {formatCurrency(taken)}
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
            Net:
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
  );
}
