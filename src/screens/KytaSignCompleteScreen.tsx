import React, { useEffect, useState } from 'react';
import { CheckCircle, FileCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockRefundableBookingForms } from '../data/mockData';

export function KytaSignCompleteScreen() {
  const { setCurrentScreen } = useApp();
  const [countdown, setCountdown] = useState(3);

  const rbfId = localStorage.getItem('selectedRBFId') || '1';
  const form = mockRefundableBookingForms.find(f => f.id === rbfId);

  useEffect(() => {
    // Auto redirect after 3 seconds
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleComplete();
    }
  }, [countdown]);

  const handleComplete = () => {
    // Update the form status in localStorage (simulation)
    localStorage.setItem(`rbf-${rbfId}-signed`, 'true');
    
    // Return to RBF Detail screen (which will show updated status)
    setCurrentScreen('rbf-detail');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-6">
      <div className="max-w-md w-full">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            {/* Animated circles */}
            <div className="absolute inset-0 animate-ping">
              <div className="w-32 h-32 bg-green-500/30 rounded-full" />
            </div>
            <div className="relative w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-2xl">
              <CheckCircle className="w-20 h-20 text-white animate-bounce" />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Ký thành công!
          </h1>
          <p className="text-lg text-gray-700 mb-2">
            Document Signed Successfully
          </p>
          <p className="text-sm text-gray-600">
            Tài liệu của bạn đã được ký và xử lý thành công
          </p>
        </div>

        {/* Document Info Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-green-200">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-7 h-7 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">
                {form?.documentName}
              </h3>
              <p className="text-xs text-gray-600">
                Booking: {form?.bookingNumber}
              </p>
            </div>
          </div>

          {/* Success Details */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Đã xác thực</p>
                <p className="text-xs text-gray-600">Email OTP verified</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Đã ký điện tử</p>
                <p className="text-xs text-gray-600">E-signature applied</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Đã lưu trữ</p>
                <p className="text-xs text-gray-600">Securely stored</p>
              </div>
            </div>
          </div>

          {/* Timestamp */}
          <div className="mt-4 pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Signed at: {new Date().toLocaleString('vi-VN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={handleComplete}
          >
            Hoàn tất {countdown > 0 && `(${countdown}s)`}
          </Button>

          <p className="text-xs text-center text-gray-500">
            Đang chuyển về màn hình chi tiết...
          </p>
        </div>

        {/* KYTA Badge */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 mb-2">Powered by</p>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg">
            <div className="w-6 h-6 bg-gradient-to-br from-[#00289B] to-[#004BB5] rounded flex items-center justify-center">
              <span className="text-white text-xs font-bold">K</span>
            </div>
            <span className="font-bold text-gray-900">KYTA</span>
            <span className="text-xs text-gray-500">E-Signature</span>
          </div>
        </div>
      </div>
    </div>
  );
}
