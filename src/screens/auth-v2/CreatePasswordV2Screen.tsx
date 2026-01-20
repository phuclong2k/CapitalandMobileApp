import React, { useState } from 'react';
import { ArrowLeft, Lock, CheckCircle } from 'lucide-react';
import { HeroSection, BottomSheet, AuthInput, AuthButton, PasswordStrength } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';

export function CreatePasswordV2Screen() {
  const { setCurrentScreen, setUser } = useApp();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const validatePassword = () => {
    const newErrors: Record<string, string> = {};

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = 'Password must contain at least one uppercase letter';
    } else if (!/\d/.test(password)) {
      newErrors.password = 'Password must contain at least one number';
    } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      newErrors.password = 'Password must contain at least one special character';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreateAccount = () => {
    if (!validatePassword()) return;

    setLoading(true);
    // Simulate account creation
    setTimeout(() => {
      // Set user and complete registration
      setUser({
        id: '1',
        type: 'customer',
        customerType: 'individual',
        name: 'Nguyen Van An',
        email: 'nguyen.van.an@email.com',
        phone: '+84 912 345 678',
        hasBiometric: false,
        tier: 'Bronze',
        points: 0
      });
      localStorage.setItem('hasSession', 'true');
      setLoading(false);
      setCurrentScreen('customer-home');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <HeroSection>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => setCurrentScreen('auth-v2-register-otp')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-white font-semibold text-lg">Create Password</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Hero Content */}
        <div className="px-6 py-12 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-3">
            Secure Your Account
          </h1>
          <p 
            className="text-white/80 text-lg"
            style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
          >
            Create a strong password
          </p>
        </div>
      </HeroSection>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 overflow-y-auto">
        <BottomSheet>
          <div className="mt-4 space-y-6 pb-8">
            {/* Password Input */}
            <AuthInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors({ ...errors, password: '' });
              }}
              error={errors.password}
              icon={<Lock className="w-5 h-5" />}
            />

            {/* Password Strength Indicator */}
            {password && (
              <div className="px-1">
                <PasswordStrength password={password} />
              </div>
            )}

            {/* Confirm Password Input */}
            <AuthInput
              label="Confirm Password"
              type="password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                setErrors({ ...errors, confirmPassword: '' });
              }}
              error={errors.confirmPassword}
              icon={<Lock className="w-5 h-5" />}
            />

            {/* Success message when passwords match */}
            {password && confirmPassword && password === confirmPassword && !errors.confirmPassword && (
              <div className="flex items-center gap-2 text-green-600 text-sm">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Passwords match!</span>
              </div>
            )}

            {/* Security Tips */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
              <p className="text-sm font-semibold text-gray-900 mb-2">
                Password Security Tips:
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• Use a mix of uppercase, lowercase, numbers, and symbols</li>
                <li>• Avoid common words or personal information</li>
                <li>• Don't reuse passwords from other accounts</li>
              </ul>
            </div>

            {/* Create Account Button */}
            <AuthButton
              onClick={handleCreateAccount}
              loading={loading}
              disabled={!password || !confirmPassword}
            >
              Create Account
            </AuthButton>

            {/* Terms Note */}
            <p className="text-xs text-gray-600 text-center leading-relaxed px-4">
              By creating an account, you agree to our{' '}
              <button className="text-[#00289B] font-semibold hover:underline">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="text-[#00289B] font-semibold hover:underline">
                Privacy Policy
              </button>
            </p>
          </div>
        </BottomSheet>
      </div>
    </div>
  );
}
