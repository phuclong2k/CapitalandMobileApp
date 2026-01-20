import React, { useState, useEffect } from 'react';
import { X, Mail, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockRefundableBookingForms } from '../data/mockData';

export function KytaVerifyCodeScreen() {
  const { setCurrentScreen, user } = useApp();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [canResend, setCanResend] = useState(false);

  const rbfId = localStorage.getItem('selectedRBFId') || '1';
  const form = mockRefundableBookingForms.find(f => f.id === rbfId);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single digit
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length === 6) {
      setIsVerifying(true);
      
      // Simulate verification delay
      setTimeout(() => {
        setIsVerifying(false);
        // Navigate to completion screen
        setCurrentScreen('kyta-sign-complete');
      }, 2000);
    }
  };

  const handleResend = () => {
    if (canResend) {
      setCountdown(60);
      setCanResend(false);
      setOtp(['', '', '', '', '', '']);
      // Show toast or notification
      alert('Mã xác thực mới đã được gửi đến email của bạn');
    }
  };

  const handleCancel = () => {
    // Return to RBF Detail without changing status
    setCurrentScreen('rbf-detail');
  };

  const isComplete = otp.every(digit => digit !== '');

  return (
    <div className="min-h-screen bg-white">
      {/* KYTA Header */}
      <div className="bg-gradient-to-r from-[#00289B] to-[#004BB5] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="text-center">
          <div className="inline-block p-3 bg-white/20 rounded-2xl mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <Mail className="w-8 h-8 text-[#00289B]" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Xác thực Email</h1>
          <p className="text-white/90 text-sm">Verify Email OTP</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 py-8">
        {/* Info Box */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <div className="flex gap-3">
            <Mail className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">
                Mã xác thực đã được gửi
              </p>
              <p className="text-sm text-blue-700">
                Vui lòng kiểm tra email <span className="font-semibold">{user?.email || 'nguyen.van.anh@email.com'}</span> 
                {' '}và nhập mã xác thực 6 chữ số.
              </p>
            </div>
          </div>
        </div>

        {/* Document Info */}
        <div className="mb-8 pb-6 border-b border-gray-200">
          <p className="text-xs text-gray-500 mb-2">Tài liệu</p>
          <p className="font-semibold text-gray-900 text-sm">{form?.documentName}</p>
          <p className="text-xs text-gray-600 mt-1">Booking: {form?.bookingNumber}</p>
        </div>

        {/* OTP Input */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
            Nhập mã xác thực (OTP)
          </label>
          <div className="flex gap-3 justify-center mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleOtpChange(index, e.target.value.replace(/\D/g, ''))}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-[#00289B] focus:ring-2 focus:ring-[#00289B]/20 focus:outline-none transition-all"
              />
            ))}
          </div>

          {/* Countdown / Resend */}
          <div className="text-center">
            {canResend ? (
              <button
                onClick={handleResend}
                className="text-sm text-[#00289B] font-medium hover:underline"
              >
                Gửi lại mã xác thực
              </button>
            ) : (
              <p className="text-sm text-gray-600">
                Gửi lại mã sau <span className="font-semibold text-[#00289B]">{countdown}s</span>
              </p>
            )}
          </div>
        </div>

        {/* Verify Button */}
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={handleVerify}
            disabled={!isComplete || isVerifying}
          >
            {isVerifying ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Đang xác thực...</span>
              </>
            ) : (
              'Xác nhận'
            )}
          </Button>

          <Button
            fullWidth
            variant="secondary"
            onClick={handleCancel}
          >
            Hủy
          </Button>
        </div>

        {/* Security Note */}
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-xs text-amber-800 text-center">
            ⚠️ Không chia sẻ mã OTP với bất kỳ ai. KYTA sẽ không bao giờ yêu cầu mã OTP qua điện thoại.
          </p>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Không nhận được email?{' '}
            <button className="text-[#00289B] font-medium hover:underline">
              Kiểm tra thư mục Spam
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
