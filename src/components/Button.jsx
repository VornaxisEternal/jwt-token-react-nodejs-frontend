import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';
  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] hover:from-indigo-400 hover:to-purple-500',
    danger:
      'bg-red-500 text-white shadow-md hover:bg-red-600 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-colors duration-300',
    ghost:
      'bg-transparent text-gray-400 hover:bg-white/10 hover:text-white rounded-lg border border-transparent',
    secondary:
      'bg-white/10 text-white border border-white/20 hover:border-white/30 hover:bg-white/20 shadow-sm hover:shadow-md hover:scale-[1.01]',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
      whileHover={disabled ? {} : { scale: variant !== 'ghost' ? 1.02 : 1 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
