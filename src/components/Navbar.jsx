import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useAuthModal } from '../context/AuthModalContext';
import { LayoutDashboard, LogOut, LogIn, UserPlus, Calendar as CalendarIcon } from 'lucide-react';
import Button from './Button';
import ConfirmDialog from './ConfirmDialog';
import Calendar from './Calendar';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { openAuthModal } = useAuthModal();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const calendarRef = useRef(null);

  const selectedDate = searchParams.get('date') || null;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target)) {
        setShowCalendar(false);
      }
    };
    if (showCalendar) document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showCalendar]);

  const handleLogoutConfirm = () => {
    logout();
    setShowLogoutConfirm(false);
    navigate('/');
  };

  const handleCalendarSelectDate = (date) => {
    setShowCalendar(false);
    if (date) {
      navigate(`/dashboard?date=${date}`);
    } else {
      navigate('/dashboard');
    }
  };

  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || '?';

  return (
    <>
      <ConfirmDialog
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={handleLogoutConfirm}
        title="Log out"
        message="Are you sure you want to log out?"
        confirmLabel="Log out"
        cancelLabel="Cancel"
        variant="primary"
      />
      <nav className="sticky top-0 z-40 bg-white/5 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-container mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="text-base font-semibold text-white tracking-tight relative group"
          >
            Task Manager
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400 group-hover:w-full transition-all duration-300 ease-out" />
          </Link>
          <div className="flex items-center gap-1">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 mr-2">
                  <div
                    className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center text-xs font-semibold shadow-lg"
                    title={user?.name}
                  >
                    {initials}
                  </div>
                  <span className="text-sm text-gray-300 hidden sm:inline font-medium">
                    {user?.name}
                  </span>
                </div>
                <Link to="/dashboard">
                  <motion.span
                    className="flex items-center gap-2 text-sm text-gray-300 hover:text-white px-3 py-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                    whileHover={{ y: -1 }}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </motion.span>
                </Link>
                <div className="relative" ref={calendarRef}>
                  <button
                    type="button"
                    onClick={() => setShowCalendar(!showCalendar)}
                    className={`flex items-center gap-2 text-sm px-3 py-2 rounded-xl transition-all duration-300 ${
                      showCalendar
                        ? 'bg-white/10 text-white'
                        : 'text-gray-300 hover:text-white hover:bg-white/10'
                    }`}
                    aria-label="Calendar"
                  >
                    <CalendarIcon className="w-4 h-4" />
                    Calendar
                  </button>
                  {showCalendar && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute right-0 top-full mt-2 z-50"
                    >
                      <Calendar
                        tasks={[]}
                        selectedDate={selectedDate}
                        onSelectDate={handleCalendarSelectDate}
                        size="large"
                      />
                    </motion.div>
                  )}
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setShowLogoutConfirm(true)}
                  className="gap-2 text-sm text-gray-300 hover:text-white"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </Button>
              </>
            ) : (
              <>
                <motion.button
                  onClick={() => openAuthModal('login')}
                  className="flex items-center gap-2 text-sm text-gray-300 hover:text-white px-3 py-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                  whileHover={{ y: -1 }}
                >
                  <LogIn className="w-4 h-4" />
                  Sign in
                </motion.button>
                <motion.button
                  onClick={() => openAuthModal('register')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <UserPlus className="w-4 h-4" />
                  Sign up
                </motion.button>
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
