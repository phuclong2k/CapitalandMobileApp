import React, { useEffect } from 'react';
import { CheckCircle2, ShieldCheck, Award } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';

export function CCCDStep4Screen() {
  const { setCurrentScreen, user } = useApp();

  // Confetti-like celebration effect
  useEffect(() => {
    // Ensure verified status is set
    localStorage.setItem('cccd-verified', 'true');
  }, []);

  const handleReturnHome = () => {
    // Clear demo mode flag (optional)
    localStorage.removeItem('cccd-demo-mode');
    
    // Get return screen from localStorage
    let returnScreen = localStorage.getItem('cccd-return-screen');
    
    // If no return screen set, determine based on user type
    if (!returnScreen) {
      // Visitors MUST go to visitor-home, never customer-home
      returnScreen = user?.type === 'visitor' ? 'visitor-home' : 'customer-home';
    }
    
    localStorage.removeItem('cccd-return-screen');
    setCurrentScreen(returnScreen);
  };

  const handleReVerify = () => {
    // Restart verification flow - clear verified status for demo replay
    localStorage.removeItem('cccd-verified');
    localStorage.removeItem('cccd-demo-mode');
    setCurrentScreen('cccd-step-1');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-[rgba(202,185,164,0.2)] to-purple-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl">
              <CheckCircle2 className="w-20 h-20 text-white" strokeWidth={2.5} />
            </div>
            {/* Animated Rings */}
            <div className="absolute inset-0 border-4 border-green-400 rounded-full animate-ping opacity-40" />
            <div className="absolute inset-0 border-4 border-green-300 rounded-full animate-pulse" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Xác thực thành công!
          </h1>
          <p className="text-lg text-gray-600">
            Tài khoản của bạn đã được xác thực
          </p>
        </div>

        {/* Success Details */}
        <Card padding="lg" className="mb-6 bg-white shadow-xl">
          <div className="space-y-4">
            <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">CCCD đã xác thực</h3>
                <p className="text-sm text-gray-600">
                  Thông tin của bạn đã được xác minh và bảo mật
                </p>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
              <div className="w-12 h-12 bg-[rgba(202,185,164,0.25)] rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-[#90533A]" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Tài khoản đã nâng cấp</h3>
                <p className="text-sm text-gray-600">
                  Bạn có thể sử dụng đầy đủ tính năng của ứng dụng
                </p>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Bảo mật cao</h3>
                <p className="text-sm text-gray-600">
                  Dữ liệu của bạn được mã hóa và bảo vệ tuyệt đối
                </p>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
            </div>
          </div>
        </Card>

        {/* Benefits Notice */}
        <Card padding="md" className="mb-6 bg-gradient-to-br from-[rgba(202,185,164,0.2)] to-[rgba(202,185,164,0.3)] border-[rgba(202,185,164,0.4)]">
          <h3 className="font-semibold text-gray-900 mb-2">🎉 Quyền lợi đã được kích hoạt:</h3>
          <ul className="space-y-1.5 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">✓</span>
              <span>Ký hợp đồng điện tử (KYTA)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">✓</span>
              <span>Truy cập đầy đủ thông tin thanh toán</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">✓</span>
              <span>Đặt lịch bàn giao căn hộ</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">✓</span>
              <span>Tham gia chương trình loyalty tích điểm</span>
            </li>
          </ul>
        </Card>

        {/* CTA */}
        <Button
          fullWidth
          size="lg"
          onClick={handleReturnHome}
          className="shadow-xl"
        >
          Quay về Trang chủ
        </Button>

        {/* Re-verify Demo CTA */}
        <button
          onClick={handleReVerify}
          className="w-full mt-3 text-center text-sm text-gray-600 hover:text-gray-900 py-2"
        >
          Xác thực lại (Demo)
        </button>
      </div>
    </div>
  );
}