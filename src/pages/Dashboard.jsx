import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  getTasks,
  createTask as createTaskApi,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from '../api/taskApi';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Button from '../components/Button';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';
import ConfirmDialog from '../components/ConfirmDialog';
import TaskDetailModal from '../components/TaskDetailModal';
import SetDateModal from '../components/SetDateModal';
import EditTaskModal from '../components/EditTaskModal';
import AlertModal from '../components/AlertModal';
import { AnimatedFade, AnimatedStagger, AnimatedItem } from '../components/AnimatedContainer';
import { Plus, Inbox, Sparkles } from 'lucide-react';

export default function Dashboard() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedDate = searchParams.get('date') || null;
  const [selectedTask, setSelectedTask] = useState(null);
  const [setDateTask, setSetDateTask] = useState(null);
  const [showDateUpdatedAlert, setShowDateUpdatedAlert] = useState(false);

  const fetchTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await getTasks();
      const taskList = res.data?.data?.tasks ?? [];
      setTasks(taskList);
      return taskList;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async (data) => {
    setError('');
    try {
      await createTaskApi(data);
      setShowForm(false);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdate = async (id, data) => {
    setError('');
    try {
      await updateTaskApi(id, data);
      setEditingId(null);
      const taskList = await fetchTasks();
      const updated = Array.isArray(taskList) ? taskList.find((t) => String(t._id) === String(id)) : null;
      if (updated && selectedTask && String(selectedTask._id) === String(id)) {
        setSelectedTask(updated);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteClick = (id) => setDeleteConfirmId(id);

  const handleDeleteConfirm = async () => {
    if (!deleteConfirmId) return;
    const id = deleteConfirmId;
    setDeleteConfirmId(null);
    setError('');
    try {
      await deleteTaskApi(id);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const handleSetDateSave = async ({ startDate: newStart, endDate: newEnd }) => {
    if (!setDateTask) return;
    const id = setDateTask._id;
    setError('');
    try {
      const res = await updateTaskApi(id, { startDate: newStart, endDate: newEnd });
      const updatedTask = res.data?.data?.task;
      if (updatedTask) {
        setTasks((prev) =>
          prev.map((t) => (String(t._id) === String(id) ? updatedTask : t))
        );
        setSelectedTask((current) =>
          current && String(current._id) === String(id) ? updatedTask : current
        );
      } else {
        await fetchTasks();
      }
      setSetDateTask(null);
      setShowDateUpdatedAlert(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update dates');
    }
  };

  const displayName = user?.name?.split(' ')[0] || user?.name || 'there';

  const toDateKey = (dateVal) => {
    if (!dateVal) return null;
    const d = new Date(dateVal);
    if (Number.isNaN(d.getTime())) return null;
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };
  const taskIncludesDate = (task, dateKey) => {
    const startKey = toDateKey(task.startDate);
    const endKey = toDateKey(task.endDate);
    if (!startKey && !endKey) return false;
    if (startKey && endKey) return dateKey >= startKey && dateKey <= endKey;
    if (startKey) return dateKey === startKey;
    return dateKey === endKey;
  };
  const selectedDateNorm = selectedDate ? selectedDate.trim() : null;
  const tasksDueOnSelectedDate =
    selectedDateNorm ? tasks.filter((t) => taskIncludesDate(t, selectedDateNorm)) : [];
  const filteredTasks = selectedDateNorm ? tasksDueOnSelectedDate : tasks;

  const selectedDateFormatted = selectedDateNorm
    ? new Date(selectedDateNorm + 'T12:00:00.000Z').toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }).replace(/,/g, '')
    : null;

  return (
    <>
      <ConfirmDialog
        isOpen={!!deleteConfirmId}
        onClose={() => setDeleteConfirmId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete task"
        message="This task will be permanently removed. This cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
      />
      {selectedTask && (
        <TaskDetailModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onSetDate={(task) => setSetDateTask(task)}
        />
      )}
      {setDateTask && (
        <SetDateModal
          task={setDateTask}
          onClose={() => setSetDateTask(null)}
          onSave={handleSetDateSave}
        />
      )}
      {editingId && (() => {
        const task = tasks.find((t) => String(t._id) === String(editingId));
        return task ? (
          <EditTaskModal
            task={task}
            onClose={() => setEditingId(null)}
            onSave={(data) => handleUpdate(task._id, data)}
          />
        ) : null;
      })()}
      <AlertModal
        isOpen={showDateUpdatedAlert}
        onClose={() => setShowDateUpdatedAlert(false)}
        title="Dates updated"
        message="Start and end dates have been updated."
      />
      <Container>
        <AnimatedFade>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8 mb-12">
            <div>
              <motion.h1
                className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.4 }}
              >
                Welcome back, {displayName}
                <Sparkles className="inline-block w-6 h-6 ml-2 text-amber-400" />
              </motion.h1>
              <motion.p
                className="text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                Manage your tasks and stay organized.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              <Button
                variant="primary"
                onClick={() => setShowForm(!showForm)}
                className="gap-2 shrink-0"
              >
                <Plus className="w-5 h-5" />
                {showForm ? 'Cancel' : 'New task'}
              </Button>
            </motion.div>
          </div>
        </AnimatedFade>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 px-5 py-4 rounded-2xl bg-rose-500/20 text-rose-300 text-sm border border-rose-400/30 backdrop-blur-sm"
          >
            {error}
          </motion.div>
        )}

        {showForm && (
          <AnimatedFade>
            <div className="mb-12 bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-white/20 form-glass">
              <h2 className="text-lg font-semibold text-white mb-6">New task</h2>
              <TaskForm
                onSubmit={handleCreate}
                onCancel={() => setShowForm(false)}
                submitLabel="Create task"
                requireDates
              />
            </div>
          </AnimatedFade>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <motion.div
              className="w-12 h-12 rounded-2xl border-2 border-indigo-400/30 border-t-indigo-400 animate-spin"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <p className="mt-4 text-sm text-gray-400">Loading tasks…</p>
          </div>
        ) : filteredTasks.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-24 px-6 text-center"
          >
            <motion.div
              className="w-20 h-20 rounded-3xl bg-white/10 border border-white/20 flex items-center justify-center mb-8 backdrop-blur-sm"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            >
              <Inbox className="w-10 h-10 text-gray-400" />
            </motion.div>
            <h2 className="text-xl font-bold text-white mb-2">
              {selectedDateNorm ? 'No tasks for this date' : 'No tasks yet'}
            </h2>
            <p className="text-gray-400 max-w-sm mb-10 leading-relaxed">
              {selectedDateNorm
                ? 'Try another date or clear the filter to see all tasks.'
                : 'Create your first task and start getting things done.'}
            </p>
            {selectedDateNorm ? (
              <Button variant="secondary" onClick={() => setSearchParams({})}>
                Clear filter
              </Button>
            ) : (
              <Button variant="primary" onClick={() => setShowForm(true)} className="gap-2">
                <Plus className="w-5 h-5" />
                Create task
              </Button>
            )}
          </motion.div>
        ) : (
          <>
            {selectedDateNorm && (
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-white">
                  Tasks for {selectedDateFormatted}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {filteredTasks.length} {filteredTasks.length === 1 ? 'task' : 'tasks'} due this day
                </p>
              </div>
            )}
            <AnimatedStagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTasks.map((task) => (
                <AnimatedItem key={String(task._id)}>
                  <TaskCard
                    task={task}
                    onViewTask={setSelectedTask}
                    onEdit={() => setEditingId(String(task._id))}
                    onDelete={handleDeleteClick}
                  />
                </AnimatedItem>
              ))}
            </AnimatedStagger>
          </>
        )}
      </Container>
    </>
  );
}
