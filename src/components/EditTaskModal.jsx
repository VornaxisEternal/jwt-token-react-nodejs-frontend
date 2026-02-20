import Modal from './Modal';
import TaskForm from './TaskForm';

/**
 * Modal for editing a task. Uses shared Modal component; business logic unchanged.
 */
export default function EditTaskModal({ task, onClose, onSave }) {
  if (!task) return null;

  const handleSubmit = (data) => {
    onSave(data);
  };

  return (
    <Modal
      isOpen={!!task}
      onClose={onClose}
      title="Edit task"
      titleId="edit-task-title"
    >
      <div className="modal-form">
        <TaskForm
          initialValues={{
            title: task.title,
            description: task.description,
            completed: task.completed,
            startDate: task.startDate,
            endDate: task.endDate,
          }}
          submitLabel="Save"
          onSubmit={handleSubmit}
          onCancel={onClose}
        />
      </div>
    </Modal>
  );
}
