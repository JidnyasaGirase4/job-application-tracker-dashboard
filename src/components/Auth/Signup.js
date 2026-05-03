import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiMail, FiLock, FiArrowRight, FiZap } from "react-icons/fi";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (password !== confirmPassword) return setError("Passwords do not match");
    if (password.length < 6) return setError("Password must be at least 6 characters");

    try {
      setError("");
      setLoading(true);
      await signup(email, password);
      navigate("/");
    } catch (err) {
      const code = err?.code || "";
      const map = {
        "auth/email-already-in-use": "An account with this email already exists.",
        "auth/invalid-email": "That email address is not valid.",
        "auth/weak-password": "Password is too weak. Use at least 6 characters.",
        "auth/operation-not-allowed": "Email/Password sign-up is disabled in Firebase.",
        "auth/network-request-failed": "Network error. Check your internet connection.",
        "auth/invalid-api-key": "Firebase is not configured (missing API key).",
        "auth/configuration-not-found": "Email/Password sign-in is not enabled in Firebase.",
      };
      setError(map[code] || `Sign up failed: ${code || err?.message || "Unknown error"}`);
    }
    setLoading(false);
  }

  return (
    <div className="auth-page">
      <div className="auth-branding auth-branding--signup">
        <div className="auth-branding__blob">
          <div className="auth-branding__blob-circle--top" />
          <div className="auth-branding__blob-circle--bottom auth-branding__blob-circle--teal" />
        </div>
        <div className="auth-branding__content">
          <div className="auth-branding__icon">
            <FiZap />
          </div>
          <h1 className="auth-branding__title">
            Start organizing your career journey
          </h1>
          <p className="auth-branding__subtitle--signup">
            Create a free account and never lose track of a job application again.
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
            <div className="auth-mobile-logo__icon auth-mobile-logo__icon--signup">
              <FiZap />
            </div>
            <span className="auth-mobile-logo__text">JobTracker</span>
          </div>

          <h2 className="auth-form__title">Create your account</h2>
          <p className="auth-form__subtitle">Start tracking your applications for free</p>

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
                  placeholder="At least 6 characters"
                />
              </div>
            </div>

            <div>
              <label className="auth-form__label">Confirm password</label>
              <div className="auth-form__input-wrapper">
                <FiLock className="auth-form__input-icon" />
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="auth-form__input"
                  placeholder="Confirm your password"
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={loading}
              type="submit"
              className="auth-form__submit auth-form__submit--signup"
            >
              {loading ? (
                <div className="auth-form__spinner" />
              ) : (
                <>
                  Create Account
                  <FiArrowRight className="auth-form__submit-icon" />
                </>
              )}
            </motion.button>
          </form>

          <p className="auth-form__footer">
            Already have an account?{" "}
            <Link to="/login" className="auth-form__footer-link">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
