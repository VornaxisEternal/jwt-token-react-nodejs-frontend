import { useState, useEffect } from 'react';
import Modal from './Modal';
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

export default function SetDateModal({ task, onClose, onSave }) {
  const [startDate, setStartDate] = useState(toDateOnly(task?.startDate) || '');
  const [endDate, setEndDate] = useState(toDateOnly(task?.endDate) || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setStartDate(toDateOnly(task.startDate) || '');
      setEndDate(toDateOnly(task.endDate) || '');
      setError('');
    }
  }, [task?.startDate, task?.endDate]);

  if (!task) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const startVal = (startDate || '').trim();
    const endVal = (endDate || '').trim();
    if (!startVal && !endVal) {
      setError('Please set at least a start date or end date.');
      return;
    }
    onSave({
      startDate: startVal || null,
      endDate: endVal || null,
    });
  };

  return (
    <Modal isOpen={!!task} onClose={onClose} title="Set dates" titleId="set-date-title">
      <p className="text-sm text-gray-400 mb-5 truncate">{task.title}</p>
      <form onSubmit={handleSubmit} className="modal-form space-y-5">
        <div>
          <label htmlFor="set-start-input" className="label">
            Start date
          </label>
          <input
            id="set-start-input"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label htmlFor="set-end-input" className="label">
            End date
          </label>
          <input
            id="set-end-input"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="input-field"
          />
        </div>
        {error && <p className="error-msg">{error}</p>}
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            Save
          </Button>
        </div>
      </form>
    </Modal>
  );
}
