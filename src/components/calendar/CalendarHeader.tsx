export default function CalendarHeader({ date }: { date: Date }) {
  const month = date.toLocaleString('default', { month: 'long' });
  const year = date.getFullYear();

  return (
    <div className="text-center text-xl font-semibold mb-2">
      {month} {year}
    </div>
  );
}
