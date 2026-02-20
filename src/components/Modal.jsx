import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, CheckSquare } from 'lucide-react';
import { useModalOpen } from '../context/ModalOpenContext';

export default function Modal({
  isOpen = true,
  onClose,
  title,
  titleId = 'modal-title',
  children,
  className = '',
  closeOnOverlayClick = true,
  closeOnEscape = true,
}) {
  const panelRef = useRef(null);
  const { registerOpen, registerClose } = useModalOpen();

  useEffect(() => {
    if (isOpen) {
      registerOpen();
      return () => registerClose();
    }
  }, [isOpen, registerOpen, registerClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e) => {
      if (e.key === 'Escape' && closeOnEscape) onClose?.();
    };
    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, closeOnEscape]);

  useEffect(() => {
    if (!isOpen || !panelRef.current) return;
    const panel = panelRef.current;
    const focusables = panel.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    const list = [...focusables];
    if (list.length) list[0].focus();
    const handleKeyDown = (e) => {
      if (e.key !== 'Tab') return;
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    panel.addEventListener('keydown', handleKeyDown);
    return () => panel.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = () => {
    if (closeOnOverlayClick) onClose?.();
  };

  return (
    <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
        onClick={handleOverlayClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          ref={panelRef}
          className={`bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl w-full max-w-[420px] max-h-[85vh] overflow-hidden flex flex-col modal-glass ${className}`}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          style={{
            boxShadow: '0 0 60px rgba(99, 102, 241, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div className="p-6 overflow-y-auto min-w-0 flex-1">
            <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-white/20">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center shadow-lg">
                  <CheckSquare className="w-7 h-7 text-white" aria-hidden />
                </div>
                <h2
                  id={titleId}
                  className="text-lg font-semibold text-white tracking-tight break-words"
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="min-w-0 text-sm text-gray-300">{children}</div>
          </div>
        </motion.div>
      </motion.div>
  );
}
