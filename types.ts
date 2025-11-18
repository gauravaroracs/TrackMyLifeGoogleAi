export type Category = 'Studies' | 'Personal';

export interface Goal {
  id: string;
  title: string;
  category: Category;
  defaultDurationMinutes: number; // e.g., 25
  accumulatedMinutesToday: number;
  lastSessionTimestamp?: number;
  isCompletedToday: boolean;
}

export interface ChartDataPoint {
  day: number;
  actual: number;
  projected: number; // The exponential curve
}

export interface AIScheduleResponse {
  advice: string;
  schedule: { time: string; activity: string }[];
}