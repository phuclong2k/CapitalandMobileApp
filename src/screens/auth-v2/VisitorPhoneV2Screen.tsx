import React, { useState } from 'react';
import { Phone, ArrowLeft, Shield, Mail } from 'lucide-react';
import { HeroSection, BottomSheet, AuthInput, AuthButton } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function VisitorPhoneV2Screen() {
  const { setCurrentScreen } = useApp();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePhone = (phone: string) => {
    // Remove spaces and special characters
    const cleaned = phone.replace(/\s+/g, '');
    // Vietnamese phone format: 10 digits starting with 0
    return /^0\d{9}$/.test(cleaned);
  };

  const validateEmail = (emailInput: string) => {
    // Basic email validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput);
  };

  const handleContinue = () => {
    setError('');
    setEmailError('');
    
    if (!phoneNumber) {
      setError('Please enter your phone number');
      return;
    }

    if (!validatePhone(phoneNumber)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    if (!email) {
      setEmailError('Please enter your email address');
      return;
    }

    if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Store email in context or pass it to OTP screen
      localStorage.setItem('visitorEmail', email);
      setCurrentScreen('auth-v2-visitor-otp');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section - Matching Customer Login */}
      <div className="relative bg-gradient-to-br from-[#00289B] via-[#0039C7] to-[#00289B] pt-safe">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setCurrentScreen('auth-v2-welcome')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-white font-semibold text-lg">Visitor Access</h2>
            <div className="w-10" /> {/* Spacer */}
          </div>

          {/* Logo and Welcome */}
          <div className="px-6 py-12 text-center">
            <div className="flex justify-center mb-6">
              <img
                src={capitaOneLogo}
                alt="CapitaOne"
                className="h-16 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Welcome to CapitaLand
            </h1>
            <p 
              className="text-white/90 text-lg"
              style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
            >
              Explore our premium projects
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 -mt-6">
        <div className="bg-white rounded-t-3xl shadow-lg min-h-full">
          <div className="px-6 pt-8 pb-6">
            <div className="space-y-5">{/* Phone Input */}
              <div>
                <AuthInput
                  label="Phone Number"
                  type="tel"
                  placeholder="0912 345 678"
                  value={phoneNumber}
                  onChange={(e) => {
                    setPhoneNumber(e.target.value);
                    setError('');
                  }}
                  error={error}
                  icon={<Phone className="w-5 h-5" />}
                  maxLength={15}
                />
                {!error && (
                  <p className="text-xs text-gray-500 mt-2 ml-1">
                    Enter your Vietnamese mobile number (10 digits)
                  </p>
                )}
              </div>

              {/* Email Input */}
              <AuthInput
                label="Email Address"
                type="email"
                placeholder="example@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                }}
                error={emailError}
                helperText="We'll send verification code to this email"
                icon={<Mail className="w-5 h-5" />}
                maxLength={50}
              />

              {/* Privacy Note */}
              <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-2xl">
                <Shield className="w-5 h-5 text-[#00289B] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-1">
                    Your Privacy Matters
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    We use your phone number and email to verify your identity and send you project information. Your data is protected according to our privacy policy.
                  </p>
                </div>
              </div>

              {/* Continue Button */}
              <AuthButton
                onClick={handleContinue}
                loading={loading}
                disabled={!phoneNumber || !email}
              >
                Continue
              </AuthButton>

              {/* Already have an account */}
              <div className="text-center pt-4">
                <span className="text-gray-600">Already have an account? </span>
                <button
                  onClick={() => setCurrentScreen('auth-v2-login')}
                  className="text-[#00289B] font-semibold hover:underline"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}