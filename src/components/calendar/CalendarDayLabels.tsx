const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function CalendarDayLabels() {
  return (
    <div className="grid grid-cols-7 text-center font-medium mb-1">
      {days.map((d) => (
        <div key={d}>{d}</div>
      ))}
    </div>
  );
}
