export interface ReadingStreakSummary {
  currentStreak: number;
  bestStreak: number;
  totalReadingDays: number;
}

function toDateKey(dayNumber: number): string {
  const date = new Date(dayNumber * 86_400_000);
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}-${String(date.getUTCDate()).padStart(2, '0')}`;
}

/** Build a fixed 28-day activity window ending on the supplied local calendar date. */
export function buildReadingCalendar(activityDates: string[], today: string): ReadingCalendarDay[] {
  const todayNumber = toDayNumber(today);
  if (todayNumber === null) return [];
  const activeDays = new Set(activityDates.map(toDayNumber).filter((day): day is number => day !== null));
  return Array.from({ length: 28 }, (_, index) => {
    const day = todayNumber - 27 + index;
    return {
      date: toDateKey(day),
      dayNumber: new Date(day * 86_400_000).getUTCDate(),
      active: activeDays.has(day),
      isToday: day === todayNumber,
    };
  });
}

export interface ReadingCalendarDay {
  date: string;
  dayNumber: number;
  active: boolean;
  isToday: boolean;
}

function toDayNumber(dateKey: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return null;
  const [year, month, day] = dateKey.split('-').map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const date = new Date(timestamp);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return Math.floor(timestamp / 86_400_000);
}

export function summarizeReadingStreaks(activityDates: string[], today: string): ReadingStreakSummary {
  const days = [...new Set(activityDates.map(toDayNumber).filter((day): day is number => day !== null))].sort((a, b) => a - b);
  if (days.length === 0) return { currentStreak: 0, bestStreak: 0, totalReadingDays: 0 };

  let bestStreak = 1;
  let run = 1;
  for (let index = 1; index < days.length; index += 1) {
    run = days[index] === days[index - 1] + 1 ? run + 1 : 1;
    bestStreak = Math.max(bestStreak, run);
  }

  const todayNumber = toDayNumber(today);
  const latest = days[days.length - 1];
  let currentStreak = 0;
  if (todayNumber !== null && (latest === todayNumber || latest === todayNumber - 1)) {
    currentStreak = 1;
    for (let index = days.length - 1; index > 0 && days[index] === days[index - 1] + 1; index -= 1) {
      currentStreak += 1;
    }
  }

  return { currentStreak, bestStreak, totalReadingDays: days.length };
}