import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiArrowRight, FiZap } from "react-icons/fi";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(email, password);
      navigate("/");
    } catch (err) {
      const code = err?.code || "";
      const map = {
        "auth/invalid-email": "That email address is not valid.",
        "auth/user-not-found": "No account found with that email. Try signing up.",
        "auth/wrong-password": "Incorrect password. Please try again.",
        "auth/invalid-credential": "Incorrect email or password.",
        "auth/too-many-requests": "Too many attempts. Try again later or reset your password.",
        "auth/user-disabled": "This account has been disabled.",
        "auth/network-request-failed": "Network error. Check your internet connection.",
        "auth/invalid-api-key": "Firebase is not configured (missing API key).",
        "auth/configuration-not-found": "Email/Password sign-in is not enabled in Firebase.",
      };
      setError(map[code] || `Sign in failed: ${code || err?.message || "Unknown error"}`);
    }
    setLoading(false);
  }

  return (
    <div className="auth-page">
      <div className="auth-branding auth-branding--login">
        <div className="auth-branding__blob">
          <div className="auth-branding__blob-circle--top" />
          <div className="auth-branding__blob-circle--bottom auth-branding__blob-circle--purple" />
        </div>
        <div className="auth-branding__content">
          <div className="auth-branding__icon">
            <FiZap />
          </div>
          <h1 className="auth-branding__title">
            Track your job search with confidence
          </h1>
          <p className="auth-branding__subtitle--login">
            Organize applications, monitor progress, and land your dream job
            with our modern tracking dashboard.
          </p>
        </div>
      </div>

      <div className="auth-form-panel">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="auth-form-wrapper"
        >
          <div className="auth-mobile-logo">
            <div className="auth-mobile-logo__icon auth-mobile-logo__icon--login">
              <FiZap />
            </div>
            <span className="auth-mobile-logo__text">JobTracker</span>
          </div>

          <h2 className="auth-form__title">Welcome back</h2>
          <p className="auth-form__subtitle">Sign in to your account to continue</p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="auth-form__error"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="auth-form__fields">
            <div>
              <label className="auth-form__label">Email address</label>
              <div className="auth-form__input-wrapper">
                <FiMail className="auth-form__input-icon" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="auth-form__input"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="auth-form__label">Password</label>
              <div className="auth-form__input-wrapper">
                <FiLock className="auth-form__input-icon" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="auth-form__input"
                  placeholder="Enter your password"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={loading}
              type="submit"
              className="auth-form__submit auth-form__submit--login"
            >
              {loading ? (
                <div className="auth-form__spinner" />
              ) : (
                <>
                  Sign In
                  <FiArrowRight className="auth-form__submit-icon" />
                </>
              )}
            </motion.button>
          </form>

          <p className="auth-form__footer">
            Don't have an account?{" "}
            <Link to="/signup" className="auth-form__footer-link">
              Create one
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
