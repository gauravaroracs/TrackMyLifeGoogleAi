import { Goal } from './types';

export const INITIAL_GOALS: Goal[] = [
  {
    id: '1',
    title: 'Intro to LLM',
    category: 'Studies',
    defaultDurationMinutes: 25,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '2',
    title: 'SDMS',
    category: 'Studies',
    defaultDurationMinutes: 25,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '3',
    title: 'PGM',
    category: 'Studies',
    defaultDurationMinutes: 25,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '4',
    title: 'Intro to Crypto',
    category: 'Studies',
    defaultDurationMinutes: 25,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '5',
    title: 'German A2',
    category: 'Studies',
    defaultDurationMinutes: 25,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '6',
    title: 'Content Creation',
    category: 'Personal',
    defaultDurationMinutes: 45,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '7',
    title: 'Workout',
    category: 'Personal',
    defaultDurationMinutes: 60,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
  {
    id: '8',
    title: 'Guitar',
    category: 'Personal',
    defaultDurationMinutes: 30,
    accumulatedMinutesToday: 0,
    isCompletedToday: false,
  },
];

// Generate hypothetical "Power of Habits" data
// 1.01^365 vs linear
export const generateChartData = (): { day: number; actual: number; projected: number }[] => {
  const data = [];
  let currentActual = 10;
  let currentProjected = 10;

  for (let i = 1; i <= 30; i++) {
    // Projected represents the "1% better every day" curve (exponential)
    currentProjected = currentProjected * 1.05; 
    
    // Actual represents a realistic fluctuating but upward trend
    // Random fluctuation to simulate real life
    const improvement = Math.random() > 0.3 ? (Math.random() * 2) : -0.5;
    currentActual = currentActual + improvement + (i * 0.1);

    data.push({
      day: i,
      actual: parseFloat(currentActual.toFixed(2)),
      projected: parseFloat(currentProjected.toFixed(2)),
    });
  }
  return data;
};
