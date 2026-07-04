import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export default function LoginCard() {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <motion.div
      className="login-card"
      initial={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
      animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, x: 40, filter: 'blur(6px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="login-card__title">Welcome Back</h2>

      <input className="login-card__input" type="email" placeholder="Email address" />

      <div className="login-card__field">
        <input
          className="login-card__input"
          type={showPass ? 'text' : 'password'}
          placeholder="Password"
        />
        <button
          type="button"
          className="login-card__eye"
          onClick={() => setShowPass((s) => !s)}
          aria-label="Toggle password visibility"
        >
          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      <div className="login-card__field">
        <input
          className="login-card__input"
          type={showConfirm ? 'text' : 'password'}
          placeholder="Confirm Password"
        />
        <button
          type="button"
          className="login-card__eye"
          onClick={() => setShowConfirm((s) => !s)}
          aria-label="Toggle confirm password visibility"
        >
          {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>

      <a className="login-card__forgot" href="#forgot">
        Forgot Password?
      </a>

      <button type="button" className="login-card__submit">
        SIGN IN
      </button>

      <div className="login-card__divider">
        <span />
        <p>or</p>
        <span />
      </div>

      <button type="button" className="login-card__google">
        <svg width="16" height="16" viewBox="0 0 48 48">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
          <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.6 16 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4c-7.7 0-14.3 4.3-17.7 10.7z" />
          <path fill="#4CAF50" d="M24 44c5.3 0 10.2-2 13.9-5.4l-6.4-5.4C29.4 34.7 26.8 35.6 24 35.6c-5.3 0-9.7-3.1-11.3-7.6l-6.6 5.1C9.5 39.6 16.2 44 24 44z" />
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.4 5.4C40.9 36.6 44 30.9 44 24c0-1.3-.1-2.7-.4-3.5z" />
        </svg>
        Continue with Google
      </button>
    </motion.div>
  );
}
