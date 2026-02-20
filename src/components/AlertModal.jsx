import Modal from './Modal';
import Button from './Button';

export default function AlertModal({
  isOpen,
  onClose,
  title = 'Notice',
  message = '',
}) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      titleId="alert-dialog-title"
      closeOnOverlayClick={false}
      closeOnEscape={false}
    >
      <p className="text-sm text-gray-300 mb-6 leading-relaxed">{message}</p>
      <div className="flex justify-end">
        <Button onClick={onClose}>OK</Button>
      </div>
    </Modal>
  );
}
