import { useMemo } from 'react';
import CalendarHeader from './CalendarHeader';
import CalendarDayLabels from './CalendarDayLabels';
import CalendarGrid from './CalendarGrid';
import { getMonthMatrix } from './helpers/dateMatrix';
import type { CalendarProps } from './types';

export default function Calendar({ date }: CalendarProps) {
  const weeks = useMemo(() => getMonthMatrix(date), [date]);

  return (
    <div className="w-64 p-4 bg-gray-900 text-gray-300 rounded-lg shadow">
      <CalendarHeader date={date} />
      <CalendarDayLabels />
      <CalendarGrid weeks={weeks} date={date} />
    </div>
  );
}
