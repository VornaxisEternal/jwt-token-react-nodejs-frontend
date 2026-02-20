import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { useAuthModal } from './context/AuthModalContext';
import Navbar from './components/Navbar';
import AnimatedBackground from './components/AnimatedBackground';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  const { loading } = useAuth();
  const { openAuthModal } = useAuthModal();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.openAuth) {
      openAuthModal(location.state.openAuth);
    }
  }, [location.state?.openAuth, openAuthModal]);

  useEffect(() => {
    document.body.style.background = 'transparent';
    return () => {
      document.body.style.background = '';
    };
  }, []);

  if (loading) {
    return (
      <>
        <AnimatedBackground />
        <div className="fixed inset-0 flex flex-col items-center justify-center gap-6 z-10">
          <motion.div
            className="w-12 h-12 rounded-2xl border-2 border-indigo-400/30 border-t-indigo-400"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-medium text-gray-400"
          >
            Loading…
          </motion.span>
        </div>
      </>
    );
  }

  return (
    <>
      <AnimatedBackground />
      <Navbar />
      <AuthModal />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
