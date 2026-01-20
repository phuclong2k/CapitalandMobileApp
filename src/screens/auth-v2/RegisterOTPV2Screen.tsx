import React, { useState, useEffect } from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import { HeroSection, BottomSheet, OTPInput, AuthButton } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';

export function RegisterOTPV2Screen() {
  const { setCurrentScreen } = useApp();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (timeLeft === 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleVerify = () => {
    setError('');

    if (otp.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setLoading(true);
    // Simulate API verification
    setTimeout(() => {
      setLoading(false);
      setCurrentScreen('auth-v2-create-password');
    }, 1500);
  };

  const handleResend = () => {
    if (!canResend) return;
    
    setTimeLeft(120);
    setCanResend(false);
    setOtp('');
    setError('');
    // Simulate resend
    setTimeout(() => {
      alert('New verification code sent!');
    }, 500);
  };

  const handleSkipVerification = () => {
    // Bypass verification for development
    setCurrentScreen('auth-v2-create-password');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <HeroSection>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => setCurrentScreen('auth-v2-register-entry')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-white font-semibold text-lg">Verify Account</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Hero Content */}
        <div className="px-6 py-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">
            Verify Your Account
          </h1>
          <p className="text-white/80 text-base mb-2">
            We've sent a 6-digit verification code to
          </p>
          <p className="text-white font-semibold text-lg">
            nguyen.van.an@email.com
          </p>
        </div>
      </HeroSection>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50">
        <BottomSheet>
          <div className="mt-4 space-y-6">
            {/* OTP Input */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-4 text-center">
                Enter Verification Code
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
              {error && (
                <p className="mt-3 text-sm text-[#FF1E28] text-center">
                  {error}
                </p>
              )}
            </div>

            {/* Timer / Resend */}
            <div className="text-center">
              {canResend ? (
                <button
                  onClick={handleResend}
                  className="text-[#00289B] font-semibold text-sm hover:underline"
                >
                  Resend Code
                </button>
              ) : (
                <p className="text-gray-600 text-sm">
                  Resend code in <span className="font-semibold text-[#00289B]">{formatTime(timeLeft)}</span>
                </p>
              )}
            </div>

            {/* Security Note */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
              <p className="text-xs text-gray-600 text-center leading-relaxed">
                For your security, this code will expire in 5 minutes. Please do not share this code with anyone.
              </p>
            </div>

            {/* Verify Button */}
            <AuthButton
              onClick={handleVerify}
              loading={loading}
              disabled={otp.length !== 6}
            >
              Verify & Continue
            </AuthButton>

            {/* Back Link */}
            <div className="text-center pt-2">
              <button
                onClick={() => setCurrentScreen('auth-v2-register-entry')}
                className="text-gray-600 text-sm hover:text-gray-900"
              >
                Back to Registration
              </button>
            </div>

            {/* Skip Verification Link */}
            <div className="text-center pt-2">
              <button
                onClick={handleSkipVerification}
                className="text-gray-600 text-sm hover:text-gray-900"
              >
                Skip Verification (Dev Only)
              </button>
            </div>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}