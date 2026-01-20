import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Mail } from 'lucide-react';
import { HeroSection, BottomSheet, OTPInput, AuthButton } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function VisitorOTPV2Screen() {
  const { setCurrentScreen, setUser } = useApp();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [canResend, setCanResend] = useState(false);

  // Get email from localStorage
  const visitorEmail = localStorage.getItem('visitorEmail') || 'example@example.com';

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
      // Mock verification
      if (otp === '123456') {
        // Set visitor user
        setUser({
          id: 'visitor-1',
          type: 'visitor',
          phone: '+84 912 345 678',
          email: visitorEmail,
          name: 'Visitor'
        });
        localStorage.setItem('hasSession', 'true');
        setLoading(false);
        
        // Always navigate to visitor-home (CCCD is now optional from home)
        setCurrentScreen('visitor-home');
      } else {
        setLoading(false);
        setError('Invalid verification code. Please try again.');
        setOtp('');
      }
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
    setUser({
      id: 'visitor-1',
      type: 'visitor',
      phone: '+84 912 345 678',
      email: visitorEmail,
      name: 'Visitor'
    });
    localStorage.setItem('hasSession', 'true');
    
    // Always navigate to visitor-home (CCCD is now optional from home)
    setCurrentScreen('visitor-home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <HeroSection>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => setCurrentScreen('auth-v2-visitor-phone')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-white font-semibold text-lg">Verification</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Hero Content */}
        <div className="px-6 py-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">
            Verify Your Email
          </h1>
          <p className="text-white/80 text-base">
            We've sent a 6-digit code to
          </p>
          <p className="text-white font-semibold text-lg mt-1 px-4 break-words">
            {visitorEmail}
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
                Verification Code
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

            {/* Verify Button */}
            <AuthButton
              onClick={handleVerify}
              loading={loading}
              disabled={otp.length !== 6}
            >
              Verify & Continue
            </AuthButton>

            {/* Dev Mode: Skip Verification Button */}
            <AuthButton
              variant="ghost"
              onClick={handleSkipVerification}
            >
              Skip Verification (Dev Mode)
            </AuthButton>

            {/* Helper Text */}
            <div className="text-center pt-2">
              <p className="text-sm text-gray-600">
                Didn't receive the code?{' '}
                <button
                  onClick={() => setCurrentScreen('auth-v2-visitor-phone')}
                  className="text-[#00289B] font-semibold hover:underline"
                >
                  Change Email
                </button>
              </p>
            </div>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}