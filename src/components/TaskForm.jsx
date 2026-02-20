import { useState, useEffect } from 'react';
import Button from './Button';

function toDateOnly(value) {
  if (value == null || value === '') return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export default function TaskForm({
  initialValues,
  onSubmit,
  onCancel,
  submitLabel = 'Save',
  requireDates = false,
}) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [description, setDescription] = useState(initialValues?.description ?? '');
  const [completed, setCompleted] = useState(initialValues?.completed ?? false);
  const [startDate, setStartDate] = useState(toDateOnly(initialValues?.startDate) || '');
  const [endDate, setEndDate] = useState(toDateOnly(initialValues?.endDate) || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialValues == null) return;
    setTitle(initialValues.title ?? '');
    setDescription(initialValues.description ?? '');
    setCompleted(initialValues.completed ?? false);
    setStartDate(toDateOnly(initialValues.startDate) || '');
    setEndDate(toDateOnly(initialValues.endDate) || '');
  }, [
    initialValues?.title,
    initialValues?.description,
    initialValues?.completed,
    initialValues?.startDate,
    initialValues?.endDate,
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const trimmed = title.trim();
    if (!trimmed) {
      setError('Title is required');
      return;
    }
    if (requireDates) {
      if (!startDate || !endDate) {
        setError('Start date and end date are required');
        return;
      }
    }
    onSubmit({
      title: trimmed,
      description: description.trim(),
      completed,
      startDate: startDate || null,
      endDate: endDate || null,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="task-title" className="label">
          Title
        </label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Task title"
          maxLength={200}
          className="input-field"
        />
      </div>
      <div>
        <label htmlFor="task-desc" className="label">
          Description (optional)
        </label>
        <textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a description…"
          rows={3}
          maxLength={1000}
          className="input-field resize-none"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="min-w-0">
          <label htmlFor="task-start" className="label">
            Start date {requireDates && '(required)'}
          </label>
          <input
            id="task-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field w-full min-w-0"
            required={requireDates}
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="task-end" className="label">
            End date {requireDates && '(required)'}
          </label>
          <input
            id="task-end"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field w-full min-w-0"
            required={requireDates}
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="task-completed"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="task-completed" className="text-sm text-slate-600">
          Completed
        </label>
      </div>
      {error && <p className="error-msg">{error}</p>}
      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
