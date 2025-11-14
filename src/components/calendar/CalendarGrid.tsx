interface Props {
  weeks: (number | null)[][];
  date: Date;
}

export default function CalendarGrid({ weeks, date }: Props) {
  const today = date.getDate();

  return (
    <div className="grid grid-cols-7 gap-1">
      {weeks.map((week, i) =>
        week.map((day, j) => {
          const isToday = day === today;

          return (
            <div
              key={`${i}-${j}`}
              className={`h-10 flex items-center justify-center 
                rounded 
                ${day ? 'text-white' : 'text-transparent'}
                ${isToday ? 'bg-blue-500' : 'bg-gray-700'}
              `}
            >
              {day || ''}
            </div>
          );
        })
      )}
    </div>
  );
}
