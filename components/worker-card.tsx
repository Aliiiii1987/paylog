import { View, Text, Pressable } from 'react-native';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { formatCurrency } from '@/utils/format';

interface WorkerCardProps {
  name: string;
  totalEarned: number;
  totalTaken: number;
  balance: number;
  onPress: () => void;
  onLongPress: () => void;
}

export function WorkerCard({
  name,
  totalEarned,
  totalTaken,
  balance,
  onPress,
  onLongPress,
}: WorkerCardProps) {
  const isPositive = balance > 0;
  const isNegative = balance < 0;

  const balanceColor = isPositive
    ? Colors.success
    : isNegative
    ? Colors.danger
    : Colors.settled;

  const balancePrefix = isPositive ? '+ ' : isNegative ? '- ' : '';
  const balanceDisplay = `${balancePrefix}${formatCurrency(Math.abs(balance))}`;

  const firstName = name.split(' ')[0];
  const statusLabel = isPositive
    ? `Вы должны ${firstName}`
    : isNegative
    ? `${firstName} должен вам`
    : 'Расчёт завершён';

  const statusBg = isPositive
    ? Colors.successLight
    : isNegative
    ? Colors.dangerLight
    : Colors.settledLight;

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={({ pressed }) => ({
        backgroundColor: Colors.card,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        boxShadow: pressed
          ? '0 1px 2px rgba(0,0,0,0.06)'
          : '0 2px 8px rgba(0,0,0,0.06)',
        opacity: pressed ? 0.95 : 1,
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
            selectable
            style={{
              fontFamily: Fonts.bold,
              fontSize: 16,
              color: Colors.text,
            }}
          >
            {name}
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.textSecondary,
            }}
          >
            Заработано: {formatCurrency(totalEarned)}
          </Text>
          <Text
            style={{
              fontFamily: Fonts.regular,
              fontSize: 13,
              color: Colors.textSecondary,
            }}
          >
            Взято: {formatCurrency(totalTaken)}
          </Text>
        </View>

        {/* Right side */}
        <View style={{ alignItems: 'flex-end', gap: 6 }}>
          <Text
            selectable
            style={{
              fontFamily: Fonts.bold,
              fontSize: 20,
              color: balanceColor,
              fontVariant: ['tabular-nums'],
            }}
          >
            {balanceDisplay}
          </Text>
          <View
            style={{
              backgroundColor: statusBg,
              paddingHorizontal: 8,
              paddingVertical: 3,
              borderRadius: 6,
              borderCurve: 'continuous',
            }}
          >
            <Text
              style={{
                fontFamily: Fonts.medium,
                fontSize: 11,
                color: balanceColor,
              }}
            >
              {statusLabel}
            </Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}
