import { View, Text, FlatList, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useAppStore } from '@/store/useAppStore';
import { Fonts } from '@/constants/Typography';
import { Colors } from '@/constants/Colors';
import { MonthPicker } from '@/components/month-picker';
import { SummaryCard } from '@/components/summary-card';
import { EntryCard } from '@/components/entry-card';
import { FAB } from '@/components/fab';
import { EmptyState } from '@/components/empty-state';
import { useCallback, useMemo } from 'react';
import type { DailyEntry } from '@/store/types';

export default function WorkerDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const workers = useAppStore((s) => s.workers);
  const selectedMonth = useAppStore((s) => s.preferences.selectedMonth);
  const setSelectedMonth = useAppStore((s) => s.setSelectedMonth);
  const getWorkerMonthSummary = useAppStore((s) => s.getWorkerMonthSummary);
  const getEntriesByWorkerAndMonth = useAppStore(
    (s) => s.getEntriesByWorkerAndMonth
  );
  const deleteEntry = useAppStore((s) => s.deleteEntry);

  const worker = workers.find((w) => w.id === id);

  const summary = useMemo(
    () => (worker ? getWorkerMonthSummary(worker.id, selectedMonth) : null),
    [worker, selectedMonth, getWorkerMonthSummary]
  );

  const entries = useMemo(
    () =>
      worker ? getEntriesByWorkerAndMonth(worker.id, selectedMonth) : [],
    [worker, selectedMonth, getEntriesByWorkerAndMonth]
  );

  const handleDeleteEntry = useCallback(
    (entryId: string) => {
      deleteEntry(entryId);
    },
    [deleteEntry]
  );

  const renderEntry = useCallback(
    ({ item }: { item: DailyEntry }) => (
      <EntryCard
        date={item.date}
        earned={item.earned}
        taken={item.taken}
        onDelete={() => handleDeleteEntry(item.id)}
      />
    ),
    [handleDeleteEntry]
  );

  if (!worker || !summary) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.background,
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
    <View style={{ flex: 1, backgroundColor: Colors.background }}>
      {/* Header */}
      <View
        style={{
          backgroundColor: Colors.primary,
          paddingTop: insets.top + 8,
          paddingBottom: 20,
          paddingHorizontal: 16,
          gap: 14,
        }}
      >
        {/* Back + Name row */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            hitSlop={16}
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: 'rgba(255,255,255,0.12)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="arrow-back" size={20} color={Colors.white} />
          </Pressable>
          <Text
            selectable
            style={{
              fontFamily: Fonts.bold,
              fontSize: 20,
              color: Colors.white,
              flex: 1,
            }}
            numberOfLines={1}
          >
            {worker.name}
          </Text>
        </View>

        {/* Month picker */}
        <View style={{ alignItems: 'center' }}>
          <MonthPicker
            value={selectedMonth}
            onChange={setSelectedMonth}
            variant="dark"
          />
        </View>
      </View>

      {/* Entries list */}
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={renderEntry}
        ListHeaderComponent={
          <SummaryCard
            workerName={worker.name}
            month={selectedMonth}
            totalEarned={summary.totalEarned}
            totalTaken={summary.totalTaken}
            balance={summary.balance}
          />
        }
        contentContainerStyle={{
          padding: 16,
          gap: 12,
          paddingBottom: 100,
          ...(entries.length === 0 && { flexGrow: 1 }),
        }}
        ListEmptyComponent={
          <EmptyState
            icon="document-text-outline"
            title="No Records This Month"
            subtitle="Tap the + button to add a daily record for this worker."
          />
        }
      />

      {/* FAB */}
      <FAB onPress={() => router.push(`/add-entry?workerId=${worker.id}`)} />
    </View>
  );
}
