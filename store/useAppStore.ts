import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Preferences, Worker, DailyEntry } from './types';

function generateId(): string {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
}

function getCurrentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

// Parse DD.MM.YYYY to check if entry belongs to a given YYYY-MM
function entryMatchesMonth(entryDate: string, month: string): boolean {
  const parts = entryDate.split('.');
  const entryMonth = `${parts[2]}-${parts[1]}`;
  return entryMonth === month;
}

interface AppState {
  preferences: Preferences;
  workers: Worker[];
  entries: DailyEntry[];

  // Preferences
  setSelectedMonth: (month: string) => void;

  // Workers
  addWorker: (name: string) => Worker;
  deleteWorker: (id: string) => void;

  // Entries
  addEntry: (workerId: string, date: string, earned: number, taken: number) => DailyEntry;
  updateEntry: (entryId: string, date: string, earned: number, taken: number) => void;
  deleteEntry: (id: string) => void;

  // Computed
  getEntriesByWorkerAndMonth: (workerId: string, month: string) => DailyEntry[];
  getWorkerMonthSummary: (workerId: string, month: string) => {
    totalEarned: number;
    totalTaken: number;
    balance: number;
  };
}

export type AppStore = AppState;

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      preferences: {
        selectedMonth: getCurrentMonth(),
      },
      workers: [],
      entries: [],

      setSelectedMonth: (month: string) =>
        set((state) => ({
          preferences: { ...state.preferences, selectedMonth: month },
        })),

      addWorker: (name: string) => {
        const worker: Worker = {
          id: generateId(),
          name: name.trim(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          workers: [...state.workers, worker],
        }));
        return worker;
      },

      deleteWorker: (id: string) =>
        set((state) => ({
          workers: state.workers.filter((w) => w.id !== id),
          entries: state.entries.filter((e) => e.workerId !== id),
        })),

      addEntry: (workerId: string, date: string, earned: number, taken: number) => {
        const state = get();
        // Compute next entry number for this worker
        const workerEntries = state.entries.filter((e) => e.workerId === workerId);
        const maxNumber = workerEntries.reduce(
          (max, e) => Math.max(max, e.entryNumber || 0),
          0
        );

        const entry: DailyEntry = {
          id: generateId(),
          workerId,
          date,
          earned,
          taken,
          entryNumber: maxNumber + 1,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          entries: [...state.entries, entry],
        }));
        return entry;
      },

      updateEntry: (entryId: string, date: string, earned: number, taken: number) =>
        set((state) => ({
          entries: state.entries.map((e) =>
            e.id === entryId ? { ...e, date, earned, taken } : e
          ),
        })),

      deleteEntry: (id: string) =>
        set((state) => ({
          entries: state.entries.filter((e) => e.id !== id),
        })),

      getEntriesByWorkerAndMonth: (workerId: string, month: string) => {
        return get()
          .entries.filter(
            (e) => e.workerId === workerId && entryMatchesMonth(e.date, month)
          )
          .sort((a, b) => {
            // Sort newest first: parse DD.MM.YYYY and compare
            const [ad, am, ay] = a.date.split('.').map(Number);
            const [bd, bm, by] = b.date.split('.').map(Number);
            const dateA = new Date(ay, am - 1, ad).getTime();
            const dateB = new Date(by, bm - 1, bd).getTime();
            return dateB - dateA;
          });
      },

      getWorkerMonthSummary: (workerId: string, month: string) => {
        const entries = get().getEntriesByWorkerAndMonth(workerId, month);
        const totalEarned = entries.reduce((sum, e) => sum + e.earned, 0);
        const totalTaken = entries.reduce((sum, e) => sum + e.taken, 0);
        return {
          totalEarned,
          totalTaken,
          balance: totalEarned - totalTaken,
        };
      },
    }),
    {
      name: 'workpay-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        preferences: state.preferences,
        workers: state.workers,
        entries: state.entries,
      }),
    }
  )
);
