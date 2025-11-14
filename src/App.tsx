import { useState } from 'react';
import Calendar from './components/calendar/Calendar';

export default function App() {
  const today = new Date();

  const format = (d: Date) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const [inputValue, setInputValue] = useState<string>(format(today));
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [error, setError] = useState('');

  const validateDate = (value: string) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;

    if (!regex.test(value)) {
      setError('Enter date in format YYYY-MM-DD');
      return false;
    }

    const d = new Date(value);
    const [y, m, day] = value.split('-').map(Number);

    if (
      d.getFullYear() !== y ||
      d.getMonth() !== m - 1 ||
      d.getDate() !== day
    ) {
      setError('Invalid date. Please enter a real date.');
      return false;
    }

    setError('');
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (validateDate(value)) {
      setSelectedDate(new Date(value));
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center gap-4 p-10">
      <input
        type="text"
        placeholder="YYYY-MM-DD"
        value={inputValue}
        onChange={handleInputChange}
        className="border border-gray-300 px-3 py-2 rounded w-64 focus:outline-none focus:ring-2 focus:ring-black-500"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <Calendar date={selectedDate} />
    </div>
  );
}
