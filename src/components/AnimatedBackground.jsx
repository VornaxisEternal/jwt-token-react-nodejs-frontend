import { motion } from 'framer-motion';
import { useModalOpen } from '../context/ModalOpenContext';

const BLOBS = [
  { className: 'absolute -left-32 -top-32 h-96 w-96 rounded-full bg-purple-500/20 blur-[100px]', x: [0, 180, -120, 90, -40, 0], y: [0, -90, 140, -60, 80, 0], duration: 18 },
  { className: 'absolute right-0 top-1/4 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]', x: [0, -200, 80, -150, 60, 0], y: [0, 100, -80, 120, -50, 0], duration: 22 },
  { className: 'absolute bottom-1/4 left-1/3 h-72 w-72 rounded-full bg-cyan-500/15 blur-[80px]', x: [0, -80, 200, -120, 140, 0], y: [0, -150, 60, -90, 70, 0], duration: 20 },
  { className: 'absolute right-1/4 bottom-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-[70px]', x: [0, 150, -180, 70, -100, 0], y: [0, 70, -130, 90, -60, 0], duration: 24 },
  { className: 'absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[60px]', x: [0, -100, 120, -80, 90, 0], y: [0, 180, -100, 140, -70, 0], duration: 16 },
];

export default function AnimatedBackground() {
  const { isModalOpen } = useModalOpen();

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-black">
      {/* Floating gradient blobs - paused when modal is open for flexible interaction */}
      {BLOBS.map((blob, i) => (
        <motion.div
          key={i}
          className={blob.className}
          animate={
            isModalOpen
              ? {} // Freeze in place when modal is open
              : {
                  x: blob.x,
                  y: blob.y,
                  scale: [1, 1.12, 0.92, 1.08, 0.98, 1],
                }
          }
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 0,
          }}
        />
      ))}

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
    </div>
  );
}
