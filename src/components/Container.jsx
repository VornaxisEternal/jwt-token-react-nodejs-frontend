export default function Container({ children, className = '' }) {
  return (
    <div
      className={`max-w-6xl mx-auto px-6 py-10 sm:py-12 min-w-0 ${className}`}
    >
      {children}
    </div>
  );
}
