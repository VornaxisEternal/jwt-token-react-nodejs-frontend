import Modal from './Modal';
import Button from './Button';
import { Calendar as CalendarIcon, CheckCircle } from 'lucide-react';

export default function TaskDetailModal({ task, onClose, onSetDate }) {
  if (!task) return null;

  const fmtLong = (d) =>
    new Date(d).toLocaleDateString(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).replace(/,/g, '');
  const startDateFormatted = task.startDate ? fmtLong(task.startDate) : null;
  const endDateFormatted = task.endDate ? fmtLong(task.endDate) : null;

  return (
    <Modal isOpen={!!task} onClose={onClose} title={task.title} titleId="task-detail-title">
      <dl className="space-y-5 text-sm min-w-0">
        <div className="min-w-0">
          <dt className="text-sm font-medium text-gray-400 mb-2">Description</dt>
          <dd className="text-white min-w-0">
            {task.description ? (
              <p className="whitespace-pre-wrap break-words leading-relaxed text-gray-200">
                {task.description}
              </p>
            ) : (
              <span className="text-gray-500">No description</span>
            )}
          </dd>
        </div>

        {(startDateFormatted || endDateFormatted) && (
          <>
            {startDateFormatted && (
              <div>
                <dt className="text-sm font-medium text-gray-400 mb-1.5 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 shrink-0 text-gray-500" />
                  Start date
                </dt>
                <dd className="text-gray-200">{startDateFormatted}</dd>
              </div>
            )}
            {endDateFormatted && (
              <div>
                <dt className="text-sm font-medium text-gray-400 mb-1.5 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 shrink-0 text-gray-500" />
                  End date
                </dt>
                <dd className="text-gray-200">{endDateFormatted}</dd>
              </div>
            )}
          </>
        )}

        {!startDateFormatted && !endDateFormatted && (
          <div>
            <dt className="text-sm font-medium text-gray-400 mb-1.5">Dates</dt>
            <dd className="text-gray-500">No start or end date set</dd>
          </div>
        )}

        <div>
          <dt className="text-sm font-medium text-gray-400 mb-1.5">Status</dt>
          <dd className="text-gray-200">
            {task.completed ? (
              <span className="inline-flex items-center gap-2 text-emerald-400 font-medium">
                <CheckCircle className="w-4 h-4 shrink-0" aria-hidden />
                Done
              </span>
            ) : (
              'To do'
            )}
          </dd>
        </div>
      </dl>

      <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-white/20">
        {onSetDate && (
          <Button variant="secondary" onClick={() => onSetDate(task)} className="gap-2">
            <CalendarIcon className="w-4 h-4" />
            Set dates
          </Button>
        )}
        <Button variant="primary" onClick={onClose}>
          Close
        </Button>
      </div>
    </Modal>
  );
}
