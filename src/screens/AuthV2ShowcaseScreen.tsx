import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function AuthV2ShowcaseScreen() {
  const { setCurrentScreen } = useApp();

  const screens = [
    {
      name: 'Welcome Screen',
      route: 'auth-v2-welcome',
      description: 'Entry point with visitor and customer options',
      status: 'Complete'
    },
    {
      name: 'Visitor Phone Entry',
      route: 'auth-v2-visitor-phone',
      description: 'Phone number collection for visitors',
      status: 'Complete'
    },
    {
      name: 'Visitor OTP Verification',
      route: 'auth-v2-visitor-otp',
      description: '6-digit OTP input with timer',
      status: 'Complete'
    },
    {
      name: 'Customer Login',
      route: 'auth-v2-login',
      description: 'Email/phone + password with biometric option',
      status: 'Complete'
    },
    {
      name: 'Customer Register Entry',
      route: 'auth-v2-register-entry',
      description: 'Individual/Business registration forms',
      status: 'Complete'
    },
    {
      name: 'Register OTP Verification',
      route: 'auth-v2-register-otp',
      description: 'Email verification for new accounts',
      status: 'Complete'
    },
    {
      name: 'Create Password',
      route: 'auth-v2-create-password',
      description: 'Secure password creation with strength indicator',
      status: 'Complete'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#00289B] to-[#0039C7] pt-8 pb-12">
        <div className="max-w-lg mx-auto px-6">
          <div className="flex justify-center mb-6">
            <img
              src={capitaOneLogo}
              alt="CapitaOne"
              style={{
                height: '60px',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
          </div>
          <h1 className="text-3xl font-bold text-white text-center mb-3">
            Auth v2 (Asana-inspired)
          </h1>
          <p className="text-white/90 text-center text-lg" style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}>
            Modern mobile authentication flow
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-6 py-8">
        {/* Features */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Features</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900 font-medium">Modern Design</p>
                <p className="text-sm text-gray-600">Asana-inspired hero + bottom sheet layout</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900 font-medium">Reusable Components</p>
                <p className="text-sm text-gray-600">AuthInput, AuthButton, OTPInput, SegmentedControl</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900 font-medium">Brand Consistency</p>
                <p className="text-sm text-gray-600">CapitaLand Blue #00289B, Reddit Sans + Garamond</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900 font-medium">Accessibility</p>
                <p className="text-sm text-gray-600">44px tap targets, WCAG AA contrast, focus states</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-gray-900 font-medium">8pt Spacing System</p>
                <p className="text-sm text-gray-600">Consistent spacing and auto-layout patterns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Screens List */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Screens ({screens.length})</h2>
          <div className="space-y-3">
            {screens.map((screen) => (
              <button
                key={screen.route}
                onClick={() => setCurrentScreen(screen.route)}
                className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-5 text-left group"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-[#00289B] transition-colors">
                    {screen.name}
                  </h3>
                  <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#00289B] group-hover:translate-x-1 transition-all" />
                </div>
                <p className="text-sm text-gray-600 mb-2">{screen.description}</p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-semibold">
                  <CheckCircle className="w-3.5 h-3.5" />
                  {screen.status}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Start */}
        <div className="bg-gradient-to-br from-[#00289B]/8 to-[#00289B]/3 border-2 border-[#00289B] rounded-3xl p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Quick Start</h2>
          <p className="text-gray-700 text-sm mb-4 leading-relaxed">
            Start with the Welcome Screen to experience the complete authentication flow for both visitors and customers.
          </p>
          <Button
            fullWidth
            onClick={() => setCurrentScreen('auth-v2-welcome')}
          >
            Start Auth Flow
          </Button>
        </div>

        {/* Back to Original */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setCurrentScreen('customer-home')}
            className="text-[#00289B] font-semibold hover:underline"
          >
            Skip to Customer Home
          </button>
        </div>
      </div>
    </div>
  );
}