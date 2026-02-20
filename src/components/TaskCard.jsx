import { motion } from 'framer-motion';
import Button from './Button';
import { Pencil, Trash2, Calendar as CalendarIcon, CheckCircle } from 'lucide-react';

function formatDateRange(startDate, endDate) {
  const fmt = (d) =>
    new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }).replace(/,/g, '');
  if (startDate && endDate) {
    const s = new Date(startDate).toDateString();
    const e = new Date(endDate).toDateString();
    return s === e ? fmt(startDate) : `${fmt(startDate)} – ${fmt(endDate)}`;
  }
  if (startDate) return fmt(startDate);
  if (endDate) return fmt(endDate);
  return '';
}

export default function TaskCard({ task, onEdit, onDelete, onViewTask }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl overflow-hidden transition-all duration-300 ease-in-out hover:scale-[1.02] hover:bg-white/15 ${
        task.completed ? 'opacity-80' : ''
      }`}
    >
      <button
        type="button"
        onClick={onViewTask ? () => onViewTask(task) : undefined}
        className="w-full text-left p-6 focus:outline-none focus:ring-0"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0 overflow-hidden">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold uppercase tracking-wider ${
                  task.completed
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-white/10 text-gray-400'
                }`}
              >
                {task.completed ? (
                  <>
                    <CheckCircle className="w-4 h-4 shrink-0" aria-hidden />
                    Done
                  </>
                ) : (
                  'To do'
                )}
              </span>
              {(task.startDate || task.endDate) && (
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                  <CalendarIcon className="w-4 h-4 text-gray-500" />
                  {formatDateRange(task.startDate, task.endDate)}
                </span>
              )}
            </div>
            <h3
              className={`text-base font-bold text-white leading-snug break-words ${
                task.completed ? 'text-gray-400' : ''
              } ${onViewTask ? 'group-hover:text-indigo-300' : ''}`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="mt-2 text-sm text-gray-400 line-clamp-1 leading-relaxed break-words overflow-hidden text-ellipsis">
                {task.description}
              </p>
            )}
          </div>
        </div>
      </button>
      <div className="px-5 py-2 flex items-center justify-end gap-1.5 border-t border-white/10">
        <Button
          variant="ghost"
          onClick={() => onEdit(task)}
          className="gap-1 py-1 px-2 text-xs text-gray-400 hover:text-white hover:bg-white/10 rounded-lg"
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </Button>
        <Button
          variant="danger"
          onClick={() => onDelete(task._id)}
          className="gap-1 py-1 px-2 text-xs rounded-lg"
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </Button>
      </div>
    </motion.div>
  );
}
