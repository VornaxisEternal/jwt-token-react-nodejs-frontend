import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { login as loginApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import Container from '../components/Container';
import Button from '../components/Button';
import AlertModal from '../components/AlertModal';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const handleCloseAlert = () => {
    setShowAlert(false);
    setError('');
    setAlertMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShowAlert(false);
    if (!email.trim() || !password) {
      setError('Please fill in email and password');
      return;
    }
    setLoading(true);
    try {
      const res = await loginApi(email.trim(), password);
      const { user, token } = res.data.data;
      loginUser(user, token);
      navigate(from, { replace: true });
    } catch (err) {
      let msg = 'Login failed';
      if (!err.response) {
        msg = 'Cannot reach server. Start the backend (port 5000) and try again.';
      } else {
        const data = err.response?.data;
        msg =
          data?.message ||
          data?.error ||
          data?.msg ||
          (Array.isArray(data?.errors) ? data.errors.join(', ') : null) ||
          msg;
      }
      setError(msg);
      setAlertMessage(msg);
      setTimeout(() => setShowAlert(true), 50);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AlertModal
        isOpen={showAlert}
        onClose={handleCloseAlert}
        title="Login failed"
        message={alertMessage}
      />
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-md mx-auto pt-20 pb-24"
        >
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight mb-2">Log in</h1>
          <p className="text-slate-500 mb-10">Sign in to your account.</p>
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-8 border border-slate-100"
          >
            <div className="space-y-6">
              <div>
                <label htmlFor="login-email" className="label">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="login-password" className="label">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Your password"
                  className="input-field"
                />
              </div>
            </div>
            {error && <p className="error-msg mt-4">{error}</p>}
            <Button
              type="submit"
              variant="primary"
              disabled={loading}
              className="w-full mt-6"
            >
              {loading ? 'Signing in…' : 'Log in'}
            </Button>
          </motion.form>
          <p className="mt-10 text-center text-sm text-slate-500">
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              className="text-blue-600 font-medium hover:text-blue-700 hover:underline transition-colors"
            >
              Sign up
            </Link>
          </p>
        </motion.div>
      </Container>
    </>
  );
}
