import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, Mail, Shield, Building2, Calendar } from 'lucide-react';
import { HeroSection, BottomSheet, OTPInput, AuthButton } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function LoginOTPV2Screen() {
  const { setCurrentScreen, setUser } = useApp();
  const { t } = useLanguage();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes
  const [canResend, setCanResend] = useState(false);

  // Get customer type and credentials from localStorage
  const customerType = localStorage.getItem('loginCustomerType') as 'individual' | 'corporate' || 'individual';
  const loginCCCD = localStorage.getItem('loginCCCD') || '079094008245';
  const businessRegistration = localStorage.getItem('loginBusinessRegistration') || '0123456789012';
  const issueDate = localStorage.getItem('loginIssueDate') || '2020-01-15';
  const registeredEmail = localStorage.getItem('registeredEmail') || 'nguyen.van.an@email.com';

  // Mask email for display
  const maskEmail = (email: string) => {
    const [local, domain] = email.split('@');
    if (!local || !domain) return email;
    const maskedLocal = local.charAt(0) + '***' + local.charAt(local.length - 1);
    return `${maskedLocal}@${domain}`;
  };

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
      setError('Vui lòng nhập đầy đủ mã 6 chữ số');
      return;
    }

    setLoading(true);
    // Simulate API verification
    setTimeout(() => {
      // Mock verification - accept any 6-digit code or '123456' for demo
      if (otp.length === 6) {
        // Set customer user
        setUser({
          id: '1',
          type: 'customer',
          customerType: customerType,
          name: 'Nguyễn Văn An',
          email: registeredEmail,
          phone: '+84 912 345 678',
          hasBiometric: true,
          tier: 'Gold',
          points: 158,
          cccd: loginCCCD,
          businessRegistration: businessRegistration,
          issueDate: issueDate
        });
        localStorage.setItem('hasSession', 'true');
        setLoading(false);
        setCurrentScreen('customer-home');
      } else {
        setLoading(false);
        setError('Mã xác thực không hợp lệ. Vui lòng thử lại.');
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
      // In real app, show toast notification
      console.log('Mã xác thực mới đã được gửi đến email của bạn!');
    }, 500);
  };

  const handleSkipVerification = () => {
    // Bypass verification for development
    setUser({
      id: '1',
      type: 'customer',
      customerType: customerType,
      name: 'Nguyễn Văn An',
      email: registeredEmail,
      phone: '+84 912 345 678',
      hasBiometric: true,
      tier: 'Gold',
      points: 158,
      cccd: loginCCCD,
      businessRegistration: businessRegistration,
      issueDate: issueDate
    });
    localStorage.setItem('hasSession', 'true');
    setCurrentScreen('customer-home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#90533A] via-[#A05D42] to-[#90533A] pt-safe">
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setCurrentScreen('auth-v2-login')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-white font-semibold text-lg">Xác thực Email</h2>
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
              Xác thực Email
            </h1>
            <p className="text-white/90 text-base mb-2">
              Chúng tôi đã gửi mã 6 chữ số đến
            </p>
            <p className="text-white font-semibold text-lg break-words px-4">
              {maskEmail(registeredEmail)}
            </p>
            <p className="text-white/70 text-sm mt-3">
              Email đã đăng ký với PSS
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 -mt-6">
        <div className="bg-white rounded-t-3xl shadow-lg min-h-full">
          <div className="px-6 pt-8 pb-6">
            <div className="space-y-6">
              {/* Customer Info Banner - Dynamic based on type */}
              {customerType === 'individual' ? (
                <div className="flex items-center gap-3 p-4 bg-[rgba(202,185,164,0.15)] border border-[rgba(202,185,164,0.4)] rounded-2xl">
                  <Shield className="w-5 h-5 text-[#90533A] flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 mb-0.5">CCCD</p>
                    <p className="text-sm font-semibold text-gray-900">{loginCCCD}</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-4 bg-[rgba(202,185,164,0.15)] border border-[rgba(202,185,164,0.4)] rounded-2xl">
                    <Building2 className="w-5 h-5 text-[#90533A] flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-600 mb-0.5">Giấy CNĐKKD</p>
                      <p className="text-sm font-semibold text-gray-900">{businessRegistration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-[rgba(202,185,164,0.15)] border border-[rgba(202,185,164,0.4)] rounded-2xl">
                    <Calendar className="w-5 h-5 text-[#90533A] flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-600 mb-0.5">Ngày cấp</p>
                      <p className="text-sm font-semibold text-gray-900">
                        {new Date(issueDate).toLocaleDateString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Mã xác thực
                </label>
                <OTPInput
                  value={otp}
                  onChange={(value) => {
                    setOtp(value);
                    setError('');
                  }}
                  length={6}
                />
              </div>

              {/* Timer / Resend */}
              <div className="text-center">
                {canResend ? (
                  <button
                    onClick={handleResend}
                    className="text-sm text-[#90533A] font-semibold hover:underline"
                  >
                    Gửi lại mã
                  </button>
                ) : (
                  <p className="text-sm text-gray-600">
                    Gửi lại mã sau{' '}
                    <span className="font-semibold text-[#90533A]">
                      {formatTime(timeLeft)}
                    </span>
                  </p>
                )}
              </div>

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-sm text-[#FF1E28] text-center">{error}</p>
                </div>
              )}

              {/* Verify Button */}
              <AuthButton
                onClick={handleVerify}
                loading={loading}
                disabled={otp.length !== 6}
              >
                Xác thực & Đăng nhập
              </AuthButton>

              {/* Development Skip Button */}
              {process.env.NODE_ENV === 'development' && (
                <button
                  onClick={handleSkipVerification}
                  className="w-full py-3 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  Bỏ qua xác thực (Dev)
                </button>
              )}

              {/* Help Text */}
              <div className="text-center pt-2">
                <p className="text-sm text-gray-600 mb-2">
                  Không nhận được mã?
                </p>
                <button
                  onClick={() => setCurrentScreen('auth-v2-login')}
                  className="text-sm text-[#90533A] font-semibold hover:underline"
                >
                  {customerType === 'individual' ? 'Thay đổi CCCD' : 'Thay đổi thông tin'}
                </button>
              </div>

              {/* Info Note */}
              <div className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-2xl">
                <Mail className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-900 font-medium mb-1">
                    Email từ hồ sơ PSS
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Chúng tôi sử dụng email đã đăng ký trong hồ sơ PSS của bạn để gửi mã xác thực. Nếu cần cập nhật email, vui lòng liên hệ bộ phận hỗ trợ.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}