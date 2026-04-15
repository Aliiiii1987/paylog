export interface Preferences {
  selectedMonth: string; // Format: "YYYY-MM"
}

export interface Worker {
  id: string;
  name: string;
  createdAt: string;
}

export interface DailyEntry {
  id: string;
  workerId: string;
  date: string; // DD.MM.YYYY
  earned: number;
  taken: number;
  createdAt: string;
}
