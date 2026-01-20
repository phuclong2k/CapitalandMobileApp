import React, { useState } from 'react';
import { CreditCard, Phone, ArrowLeft, Lock } from 'lucide-react';
import { AuthInput, AuthButton, OTPInput } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

type Step = 'input-details' | 'verify-otp' | 'new-password';

export function ForgotPasswordScreen() {
  const { setCurrentScreen } = useApp();
  const [step, setStep] = useState<Step>('input-details');
  const [cccd, setCccd] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cccdError, setCccdError] = useState('');
  const [countdown, setCountdown] = useState(0);

  const validateCCCD = (value: string) => {
    if (value && value.length > 0 && value.length !== 12) {
      setCccdError('CCCD must be 12 digits');
      return false;
    }
    if (value && !/^\d+$/.test(value)) {
      setCccdError('CCCD must contain only numbers');
      return false;
    }
    setCccdError('');
    return true;
  };

  const handleSendOTP = () => {
    setError('');
    setCccdError('');

    if (!cccd || !phone) {
      setError('Please fill in all fields');
      return;
    }

    if (!validateCCCD(cccd)) {
      return;
    }

    if (cccd.length !== 12) {
      setCccdError('CCCD must be 12 digits');
      return;
    }

    setLoading(true);
    // Mock API call
    setTimeout(() => {
      setLoading(false);
      setStep('verify-otp');
      setCountdown(60);
      
      // Start countdown
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1500);
  };

  const handleVerifyOTP = () => {
    setError('');

    if (otp.length !== 6) {
      setError('Please enter the complete OTP');
      return;
    }

    setLoading(true);
    // Mock OTP verification
    setTimeout(() => {
      setLoading(false);
      // Mock: accept any 6-digit OTP
      if (otp.length === 6) {
        setStep('new-password');
      } else {
        setError('Invalid OTP. Please try again.');
      }
    }, 1000);
  };

  const handleResendOTP = () => {
    if (countdown > 0) return;
    
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setCountdown(60);
      setOtp('');
      
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }, 1000);
  };

  const handleResetPassword = () => {
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    // Mock password reset
    setTimeout(() => {
      setLoading(false);
      alert('Password reset successful! Please login with your new password.');
      setCurrentScreen('auth-v2-login');
    }, 1500);
  };

  const handleBack = () => {
    if (step === 'input-details') {
      setCurrentScreen('auth-v2-login');
    } else if (step === 'verify-otp') {
      setStep('input-details');
    } else if (step === 'new-password') {
      setStep('verify-otp');
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#00289B] via-[#0039C7] to-[#00289B] pt-safe">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={handleBack}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-white font-semibold text-lg">Reset Password</h2>
            <div className="w-10" /> {/* Spacer */}
          </div>

          {/* Logo and Title */}
          <div className="px-6 py-12 text-center">
            <div className="flex justify-center mb-6">
              <img
                src={capitaOneLogo}
                alt="CapitaOne"
                className="h-16 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              {step === 'input-details' && 'Forgot Password'}
              {step === 'verify-otp' && 'Verify OTP'}
              {step === 'new-password' && 'Create New Password'}
            </h1>
            <p 
              className="text-white/90 text-base px-4"
              style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
            >
              {step === 'input-details' && 'Enter your CCCD and phone number to receive OTP'}
              {step === 'verify-otp' && 'Enter the 6-digit code sent to your phone'}
              {step === 'new-password' && 'Choose a strong password to secure your account'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 -mt-6">
        <div className="bg-white rounded-t-3xl shadow-lg min-h-full">
          <div className="px-6 pt-8 pb-6">
            {/* Step 1: Input CCCD and Phone */}
            {step === 'input-details' && (
              <div className="space-y-5">
                {/* CCCD Input */}
                <div>
                  <AuthInput
                    label="CCCD"
                    type="tel"
                    placeholder="Enter your CCCD number"
                    value={cccd}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 12) {
                        setCccd(value);
                        validateCCCD(value);
                        setError('');
                      }
                    }}
                    onBlur={() => validateCCCD(cccd)}
                    icon={<CreditCard className="w-5 h-5" />}
                    error={cccdError}
                  />
                  {!cccdError && (
                    <p className="text-xs text-gray-500 mt-2 ml-1">
                      Use the CCCD registered in your PSS profile
                    </p>
                  )}
                </div>

                {/* Phone Input */}
                <div>
                  <AuthInput
                    label="Phone Number"
                    type="tel"
                    placeholder="Enter your registered phone number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setError('');
                    }}
                    icon={<Phone className="w-5 h-5" />}
                  />
                  <p className="text-xs text-gray-500 mt-2 ml-1">
                    OTP will be sent to this number
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-[#FF1E28] text-center">{error}</p>
                  </div>
                )}

                {/* Send OTP Button */}
                <AuthButton
                  onClick={handleSendOTP}
                  loading={loading}
                  disabled={!cccd || !phone || loading}
                >
                  Send OTP
                </AuthButton>
              </div>
            )}

            {/* Step 2: Verify OTP */}
            {step === 'verify-otp' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-4 text-center">
                    Enter OTP
                  </label>
                  <OTPInput
                    length={6}
                    value={otp}
                    onChange={(value) => {
                      setOtp(value);
                      setError('');
                    }}
                    error={!!error}
                  />
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-[#FF1E28] text-center">{error}</p>
                  </div>
                )}

                {/* Verify Button */}
                <AuthButton
                  onClick={handleVerifyOTP}
                  loading={loading}
                  disabled={otp.length !== 6 || loading}
                >
                  Verify OTP
                </AuthButton>

                {/* Resend OTP */}
                <div className="text-center">
                  <span className="text-gray-600 text-sm">Didn't receive code? </span>
                  {countdown > 0 ? (
                    <span className="text-gray-500 text-sm">
                      Resend in {countdown}s
                    </span>
                  ) : (
                    <button
                      onClick={handleResendOTP}
                      className="text-[#00289B] font-semibold text-sm hover:underline"
                    >
                      Resend OTP
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: New Password */}
            {step === 'new-password' && (
              <div className="space-y-5">
                {/* New Password */}
                <AuthInput
                  label="New Password"
                  type="password"
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setError('');
                  }}
                  icon={<Lock className="w-5 h-5" />}
                />

                {/* Confirm Password */}
                <AuthInput
                  label="Confirm Password"
                  type="password"
                  placeholder="Re-enter new password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError('');
                  }}
                  icon={<Lock className="w-5 h-5" />}
                />

                {/* Password Requirements */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-700 mb-2">Password requirements:</p>
                  <ul className="text-xs text-gray-600 space-y-1">
                    <li>• At least 8 characters</li>
                    <li>• One uppercase letter</li>
                    <li>• One number</li>
                    <li>• One special character</li>
                  </ul>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-sm text-[#FF1E28] text-center">{error}</p>
                  </div>
                )}

                {/* Reset Password Button */}
                <AuthButton
                  onClick={handleResetPassword}
                  loading={loading}
                  disabled={!newPassword || !confirmPassword || loading}
                >
                  Reset Password
                </AuthButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}