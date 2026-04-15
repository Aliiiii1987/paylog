import { View, Text, FlatList, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/useAppStore';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { MonthPicker } from '@/components/month-picker';
import { WorkerCard } from '@/components/worker-card';
import { FAB } from '@/components/fab';
import { EmptyState } from '@/components/empty-state';
import { useCallback } from 'react';

export default function WorkersListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const workers = useAppStore((s) => s.workers);
  const selectedMonth = useAppStore((s) => s.preferences.selectedMonth);
  const setSelectedMonth = useAppStore((s) => s.setSelectedMonth);
  const getWorkerMonthSummary = useAppStore((s) => s.getWorkerMonthSummary);
  const deleteWorker = useAppStore((s) => s.deleteWorker);

  const handleDeleteWorker = useCallback(
    (id: string, name: string) => {
      if (typeof window !== 'undefined' && typeof window.confirm === 'function') {
        const confirmed = window.confirm(
          `Delete ${name}? This will remove all their records.`
        );
        if (confirmed) deleteWorker(id);
      } else {
        Alert.alert(
          'Delete Worker',
          `Are you sure you want to delete ${name}? This will remove all their records.`,
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: () => deleteWorker(id),
            },
          ]
        );
      }
    },
    [deleteWorker]
  );

  const renderWorker = useCallback(
    ({ item }: { item: (typeof workers)[0] }) => {
      const summary = getWorkerMonthSummary(item.id, selectedMonth);
      return (
        <WorkerCard
          name={item.name}
          totalEarned={summary.totalEarned}
          totalTaken={summary.totalTaken}
          balance={summary.balance}
          onPress={() => router.push(`/worker/${item.id}`)}
          onLongPress={() => handleDeleteWorker(item.id, item.name)}
        />
      );
    },
    [selectedMonth, getWorkerMonthSummary, router, handleDeleteWorker]
  );

  return (
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: Colors.primary,
          paddingTop: insets.top + 12,
          paddingBottom: 20,
          paddingHorizontal: 20,
          gap: 16,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontFamily: Fonts.bold,
            fontSize: 24,
            color: Colors.white,
            letterSpacing: -0.3,
          }}
        >
          WorkPay Tracker
        </Text>
        <MonthPicker
          value={selectedMonth}
          onChange={setSelectedMonth}
          variant="dark"
        />
      </View>

      {/* Workers list */}
      <FlatList
        data={workers}
        keyExtractor={(item) => item.id}
        renderItem={renderWorker}
        contentContainerStyle={{
          padding: 16,
          gap: 12,
          paddingBottom: 100,
          ...(workers.length === 0 && { flex: 1 }),
        }}
        ListEmptyComponent={
          <EmptyState
            icon="people-outline"
            title="No Workers Yet"
            subtitle="Tap the + button to add your first worker and start tracking payments."
          />
        }
      />

      {/* FAB */}
      <FAB onPress={() => router.push('/add-worker')} />
    </View>
  );
}
