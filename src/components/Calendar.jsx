import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function toDateKey(dateVal) {
  if (!dateVal) return null;
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return null;
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function Calendar({ tasks = [], selectedDate, onSelectDate, size = 'default' }) {
  const isLarge = size === 'large';
  const [viewDate, setViewDate] = useState(() => {
    const d = new Date();
    return { year: d.getFullYear(), month: d.getMonth() };
  });

  const daysWithTasks = useMemo(() => {
    const set = new Set();
    tasks.forEach((t) => {
      const startKey = toDateKey(t.startDate);
      const endKey = toDateKey(t.endDate);
      if (!startKey && !endKey) return;
      if (startKey && endKey) {
        const [sy, sm, sd] = startKey.split('-').map(Number);
        const [ey, em, ed] = endKey.split('-').map(Number);
        const start = new Date(sy, sm - 1, sd);
        const end = new Date(ey, em - 1, ed);
        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, '0');
          const day = String(d.getDate()).padStart(2, '0');
          set.add(`${y}-${m}-${day}`);
        }
      } else if (startKey) {
        set.add(startKey);
      } else {
        set.add(endKey);
      }
    });
    return set;
  }, [tasks]);

  const { days } = useMemo(() => {
    const year = viewDate.year;
    const month = viewDate.month;
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const firstDayOfWeek = first.getDay();
    const totalDays = last.getDate();
    const days = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }
    for (let d = 1; d <= totalDays; d++) {
      days.push(new Date(year, month, d));
    }
    return { days };
  }, [viewDate.year, viewDate.month]);

  const prevMonth = () => {
    setViewDate((prev) =>
      prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }
    );
  };

  const nextMonth = () => {
    setViewDate((prev) =>
      prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }
    );
  };

  const monthLabel = new Date(viewDate.year, viewDate.month).toLocaleDateString(undefined, {
    month: 'long',
    year: 'numeric',
  }).replace(/,/g, '');

  const toKey = (d) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  const isSelected = (d) => selectedDate && d && toKey(d) === selectedDate;
  const hasTasks = (d) => d && daysWithTasks.has(toKey(d));

  return (
    <div
      className={`bg-white rounded-2xl shadow-lg border border-slate-100 ${
        isLarge ? 'p-6 min-w-[320px]' : 'p-5'
      }`}
    >
      <div className={`flex items-center justify-between ${isLarge ? 'mb-6' : 'mb-4'}`}>
        <button
          type="button"
          onClick={prevMonth}
          className={`rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all duration-300 ${
            isLarge ? 'p-2' : 'p-1.5'
          }`}
          aria-label="Previous month"
        >
          <ChevronLeft className={isLarge ? 'w-6 h-6' : 'w-5 h-5'} />
        </button>
        <h3 className="font-semibold text-slate-800 tracking-tight capitalize">
          {monthLabel}
        </h3>
        <button
          type="button"
          onClick={nextMonth}
          className={`rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-all duration-300 ${
            isLarge ? 'p-2' : 'p-1.5'
          }`}
          aria-label="Next month"
        >
          <ChevronRight className={isLarge ? 'w-6 h-6' : 'w-5 h-5'} />
        </button>
      </div>
      <div className={`grid grid-cols-7 text-center ${isLarge ? 'gap-1' : 'gap-0.5'}`}>
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className={`font-medium text-slate-400 ${isLarge ? 'text-xs py-2' : 'text-[11px] py-1'}`}
          >
            {day}
          </div>
        ))}
        {days.map((d, i) => {
          if (!d) {
            return (
              <div
                key={`empty-${i}`}
                className={isLarge ? 'aspect-square min-w-[36px]' : 'aspect-square'}
              />
            );
          }
          const key = toKey(d);
          const selected = isSelected(d);
          const hasTask = hasTasks(d);
          return (
            <motion.button
              key={key}
              type="button"
              onClick={() => onSelectDate(selected ? null : key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`aspect-square rounded-xl font-medium transition-all duration-300 flex items-center justify-center min-w-[32px] sm:min-w-[36px] ${
                isLarge ? 'text-[15px]' : 'text-[13px]'
              } ${
                selected
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md'
                  : hasTask
                  ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {d.getDate()}
            </motion.button>
          );
        })}
      </div>
      {selectedDate && (
        <button
          type="button"
          onClick={() => onSelectDate(null)}
          className={`w-full text-slate-500 hover:text-slate-800 font-medium ${
            isLarge ? 'mt-5 text-sm' : 'mt-4 text-xs'
          } transition-colors duration-300`}
        >
          Clear filter
        </button>
      )}
    </div>
  );
}
