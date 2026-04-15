import { View, Text } from 'react-native';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { formatCurrency } from '@/utils/format';

const MONTHS_RU = [
  'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
  'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь',
];

interface SummaryCardProps {
  workerName: string;
  month: string; // "YYYY-MM"
  totalEarned: number;
  totalTaken: number;
  balance: number;
}

export function SummaryCard({
  workerName,
  month,
  totalEarned,
  totalTaken,
  balance,
}: SummaryCardProps) {
  const [, monthStr] = month.split('-');
  const monthIndex = parseInt(monthStr, 10) - 1;
  const monthLabel = `${MONTHS_RU[monthIndex]} — Итог`;

  const isPositive = balance > 0;
  const isNegative = balance < 0;

  const balanceColor = isPositive
    ? Colors.success
    : isNegative
    ? Colors.danger
    : Colors.settled;

  const balanceBg = isPositive
    ? Colors.successLight
    : isNegative
    ? Colors.dangerLight
    : Colors.settledLight;

  const balancePrefix = isPositive ? '+ ' : isNegative ? '- ' : '';
  const balanceDisplay = `${balancePrefix}${formatCurrency(Math.abs(balance))}`;

  const firstName = workerName.split(' ')[0];
  const statusLabel = isPositive
    ? `Вы должны ${firstName}`
    : isNegative
    ? `${firstName} должен вам`
    : 'Расчёт завершён';

  return (
    <View
      style={{
        backgroundColor: Colors.card,
        borderRadius: 12,
        borderCurve: 'continuous',
        padding: 16,
        gap: 12,
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
      }}
    >
      {/* Title */}
      <Text
        style={{
          fontFamily: Fonts.bold,
          fontSize: 16,
          color: Colors.text,
        }}
      >
        {monthLabel}
      </Text>

      {/* Earned & Taken */}
      <View style={{ gap: 4 }}>
        <Text
          selectable
          style={{
            fontFamily: Fonts.regular,
            fontSize: 14,
            color: Colors.textSecondary,
          }}
        >
          Всего заработано: {formatCurrency(totalEarned)}
        </Text>
        <Text
          selectable
          style={{
            fontFamily: Fonts.regular,
            fontSize: 14,
            color: Colors.textSecondary,
          }}
        >
          Всего взято: {formatCurrency(totalTaken)}
        </Text>
      </View>

      {/* Balance row */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: balanceBg,
          borderRadius: 10,
          borderCurve: 'continuous',
          paddingHorizontal: 14,
          paddingVertical: 10,
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.semiBold,
            fontSize: 14,
            color: balanceColor,
          }}
        >
          Баланс:
        </Text>
        <View style={{ alignItems: 'flex-end', gap: 2 }}>
          <Text
            selectable
            style={{
              fontFamily: Fonts.bold,
              fontSize: 22,
              color: balanceColor,
              fontVariant: ['tabular-nums'],
            }}
          >
            {balanceDisplay}
          </Text>
          <Text
            style={{
              fontFamily: Fonts.medium,
              fontSize: 12,
              color: balanceColor,
            }}
          >
            {statusLabel}
          </Text>
        </View>
      </View>
    </View>
  );
}
