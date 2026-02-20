import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { X, CheckSquare } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAuthModal } from '../context/AuthModalContext';
import { useModalOpen } from '../context/ModalOpenContext';
import { login as loginApi, register as registerApi } from '../api/authApi';
import AlertModal from './AlertModal';

export default function AuthModal() {
  const { isOpen, mode, closeAuthModal, switchMode } = useAuthModal();
  const { registerOpen, registerClose } = useModalOpen();

  useEffect(() => {
    if (isOpen) {
      registerOpen();
      return () => registerClose();
    }
  }, [isOpen, registerOpen, registerClose]);
  const { loginUser, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleCloseAlert = () => {
    setShowAlert(false);
    setAlertMessage('');
    setError('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    if (!loginEmail.trim() || !loginPassword) {
      setError('Please fill in email and password');
      return;
    }
    setLoading(true);
    try {
      const res = await loginApi(loginEmail.trim(), loginPassword);
      const { user, token } = res.data.data;
      loginUser(user, token);
      closeAuthModal();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg =
        !err.response
          ? 'Cannot reach server. Start the backend (port 5000) and try again.'
          : err.response?.data?.message ||
            err.response?.data?.error ||
            'Login failed';
      setError(msg);
      setAlertMessage(msg);
      setTimeout(() => setShowAlert(true), 50);
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    if (!regName.trim() || !regEmail.trim() || !regPassword || !regConfirmPassword) {
      setError('Please fill in all fields');
      return;
    }
    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      const res = await registerApi(regName.trim(), regEmail.trim(), regPassword);
      const { user, token } = res.data.data;
      loginUser(user, token);
      closeAuthModal();
      navigate('/dashboard', { replace: true });
    } catch (err) {
      const msg =
        !err.response
          ? 'Cannot reach server. Start the backend (port 5000) and try again.'
          : err.response?.data?.message ||
            err.response?.data?.error ||
            'Registration failed';
      setError(msg);
      setAlertMessage(msg);
      setTimeout(() => setShowAlert(true), 50);
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all duration-300';
  const labelClass = 'block text-sm font-medium text-gray-300 mb-2';

  return (
    <>
      <AlertModal
        isOpen={showAlert}
        onClose={handleCloseAlert}
        title={mode === 'login' ? 'Login failed' : 'Registration failed'}
        message={alertMessage}
      />
      <AnimatePresence>
        {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAuthModal}
        >
          <motion.div
            className="relative w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              boxShadow: '0 0 60px rgba(99, 102, 241, 0.15), 0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Subtle gradient border glow */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-indigo-500/10 via-transparent to-purple-500/10 pointer-events-none" />

            <button
              type="button"
              onClick={closeAuthModal}
              className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center shadow-lg shrink-0">
                <CheckSquare className="w-7 h-7 text-white" aria-hidden />
              </div>
              <span className="text-lg font-semibold text-white">MERN Task Manager</span>
            </div>

            <AnimatePresence mode="wait">
              {mode === 'login' ? (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white tracking-tight mb-1">
                    Welcome back
                  </h2>
                  <p className="text-gray-400 mb-8">Sign in to your account.</p>

                  <form onSubmit={handleLogin} className="space-y-5">
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}>
                      <label htmlFor="auth-email" className={labelClass}>Email</label>
                      <input
                        id="auth-email"
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </motion.div>
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                      <label htmlFor="auth-password" className={labelClass}>Password</label>
                      <input
                        id="auth-password"
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Your password"
                        className={inputClass}
                      />
                    </motion.div>
                    {error && <p className="text-sm text-rose-400">{error}</p>}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {loading ? 'Signing in…' : 'Sign in'}
                    </motion.button>
                  </form>

                  <p className="mt-8 text-center text-sm text-gray-400">
                    Don&apos;t have an account?{' '}
                    <button
                      type="button"
                      onClick={switchMode}
                      className="text-indigo-400 font-medium hover:text-indigo-300 hover:underline transition-colors"
                    >
                      Register
                    </button>
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="register"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-white tracking-tight mb-1">Create account</h2>
                  <p className="text-gray-400 mb-8">Get started with your free account.</p>

                  <form onSubmit={handleRegister} className="space-y-5">
                    {['name', 'email', 'password', 'confirm'].map((field, i) => (
                      <motion.div
                        key={field}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.05 * i }}
                      >
                        <label htmlFor={`auth-${field}`} className={labelClass}>
                          {field === 'confirm' ? 'Confirm password' : field.charAt(0).toUpperCase() + field.slice(1)}
                        </label>
                        <input
                          id={`auth-${field}`}
                          type={field === 'password' || field === 'confirm' ? 'password' : field === 'email' ? 'email' : 'text'}
                          value={field === 'name' ? regName : field === 'email' ? regEmail : field === 'password' ? regPassword : regConfirmPassword}
                          onChange={(e) => {
                            if (field === 'name') setRegName(e.target.value);
                            else if (field === 'email') setRegEmail(e.target.value);
                            else if (field === 'password') setRegPassword(e.target.value);
                            else setRegConfirmPassword(e.target.value);
                          }}
                          placeholder={
                            field === 'name' ? 'Your name' :
                            field === 'email' ? 'you@example.com' :
                            field === 'password' ? 'Min 6 characters' : 'Repeat your password'
                          }
                          className={inputClass}
                        />
                      </motion.div>
                    ))}
                    {error && <p className="text-sm text-rose-400">{error}</p>}
                    <motion.button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:hover:scale-100"
                    >
                      {loading ? 'Creating account…' : 'Sign up'}
                    </motion.button>
                  </form>

                  <p className="mt-8 text-center text-sm text-gray-400">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={switchMode}
                      className="text-indigo-400 font-medium hover:text-indigo-300 hover:underline transition-colors"
                    >
                      Sign in
                    </button>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
