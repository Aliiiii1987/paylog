import { Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Colors } from '@/constants/Colors';

interface FABProps {
  onPress: () => void;
}

export function FAB({ onPress }: FABProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: pressed ? Colors.accentDark : Colors.accent,
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 14px rgba(245, 166, 35, 0.45)',
        zIndex: 10,
      })}
    >
      <Ionicons name="add" size={28} color={Colors.white} />
    </Pressable>
  );
}
