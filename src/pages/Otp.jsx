import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import './Otp.css';

const Otp = () => {
  const { tempEmail, verifyOtp, resendOtp } = useAuth();
  const navigate = useNavigate();

  const [otp, setOtp] = useState(new Array(6).fill(''));
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);

  const inputRefs = useRef([]);

  // Redirect if no registration session exists
  useEffect(() => {
    if (!tempEmail) {
      setError('No active registration session found. Please sign up first.');
    }
  }, [tempEmail]);

  // Countdown timer for resend button
  useEffect(() => {
    if (timer > 0 && tempEmail) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, tempEmail]);

  const handleChange = (value, index) => {
    if (isNaN(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1); // Get last typed character
    setOtp(newOtp);

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace') {
      if (!otp[index] && index > 0) {
        // If current box is empty, delete previous box value and focus it
        const newOtp = [...otp];
        newOtp[index - 1] = '';
        setOtp(newOtp);
        inputRefs.current[index - 1].focus();
      } else {
        // Clear current box value
        const newOtp = [...otp];
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (pastedData.length === 6 && /^\d+$/.test(pastedData)) {
      const newOtp = pastedData.split('');
      setOtp(newOtp);
      inputRefs.current[5].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    setIsLoading(true);

    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      setError('Please enter all 6 digits of the verification code.');
      setIsLoading(false);
      return;
    }

    try {
      const res = await verifyOtp(otpCode);
      if (res.success) {
        setSuccessMessage('Email verified successfully! Creating session...');
        setTimeout(() => {
          navigate('/', { replace: true });
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'Invalid or expired verification code.');
      // Clear OTP digits on failure to allow retry
      setOtp(new Array(6).fill(''));
      inputRefs.current[0].focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setError('');
    setSuccessMessage('');
    setIsLoading(true);

    try {
      const res = await resendOtp();
      if (res.success) {
        setSuccessMessage(res.message || 'Verification code resent successfully.');
        if (res.otp) {
          toast(`[DEV MODE] Simulated New OTP Code: ${res.otp}`, { duration: 6000 });
        }
        setTimer(60); // Reset countdown timer
        setOtp(new Array(6).fill(''));
        inputRefs.current[0].focus();
      }
    } catch (err) {
      setError(err.message || 'Failed to resend verification code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-background-ambient">
        <div className="ambient-glow glow-1"></div>
        <div className="ambient-glow glow-2"></div>
      </div>

      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="auth-header">
          <span className="brand-subtitle">VERIFICATION</span>
          <h1 className="brand-title serif-title gold-gradient-text">Verify Email</h1>
          {tempEmail ? (
            <p className="auth-desc">
              We sent a luxury-sealed verification code to{' '}
              <span className="highlight-email">{tempEmail}</span>
            </p>
          ) : (
            <p className="auth-desc">Verification code authentication</p>
          )}
        </div>

        {error && (
          <motion.div
            className="auth-error-alert"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <span>{error}</span>
          </motion.div>
        )}

        {successMessage && (
          <motion.div
            className="auth-success-alert"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <span>{successMessage}</span>
          </motion.div>
        )}

        {tempEmail ? (
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="otp-inputs-grid" onPaste={handlePaste}>
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  maxLength="1"
                  className="otp-digit-input"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  disabled={isLoading}
                  autoFocus={idx === 0}
                />
              ))}
            </div>

            <button
              type="submit"
              className="btn-luxury solid auth-submit-btn"
              disabled={isLoading || otp.join('').length !== 6}
            >
              {isLoading ? (
                <span className="spinner-loader"></span>
              ) : (
                'Verify & Enter'
              )}
            </button>
          </form>
        ) : (
          <div className="auth-form-fallback">
            <Link to="/signup" className="btn-luxury solid auth-submit-btn">
              Go to Signup
            </Link>
          </div>
        )}

        {tempEmail && (
          <div className="auth-footer">
            <p>
              Didn't receive the code?{' '}
              <button
                type="button"
                className="otp-resend-btn"
                onClick={handleResend}
                disabled={timer > 0 || isLoading}
              >
                {timer > 0 ? `Resend Code in ${timer}s` : 'Resend Code'}
              </button>
            </p>
            <p className="change-email-p">
              Incorrect email address?{' '}
              <Link to="/signup" className="auth-link">
                Change email
              </Link>
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Otp;
