import React, { useState } from 'react';
import { Scan, CheckCircle2, AlertCircle } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';

export function CCCDStep3Screen() {
  const { goBack, setCurrentScreen } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const isDemoMode = localStorage.getItem('cccd-demo-mode') === 'true';

  const handleStartVerification = () => {
    setIsScanning(true);
    
    // Simulate face scanning process
    setTimeout(() => {
      setIsScanning(false);
      localStorage.setItem('cccd-verified', 'true');
      setCurrentScreen('cccd-step-4');
    }, 3000);
  };

  const handleDemoSuccess = () => {
    localStorage.setItem('cccd-verified', 'true');
    setCurrentScreen('cccd-step-4');
  };

  const handleBypass = () => {
    localStorage.setItem('cccd-verified', 'true');
    setCurrentScreen('cccd-step-4');
  };

  return (
    <div className="min-h-screen bg-[#E8E8E6]">
      <TopBar 
        title="Xác thực CCCD" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#90533A]">Bước 3/4</span>
            <span className="text-sm text-gray-500">Xác thực khuôn mặt</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#90533A] rounded-full" style={{ width: '75%' }} />
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Scan className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Xác thực khuôn mặt</h2>
              <p className="text-sm text-gray-600">Xác nhận danh tính của bạn</p>
            </div>
          </div>
        </div>

        {/* Face Scanning Area */}
        <Card padding="none" className="mb-6 overflow-hidden">
          <div className="relative aspect-[3/4] bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
            {/* Face Frame */}
            <div className="relative">
              {!isScanning ? (
                <div className="w-64 h-80 border-4 border-dashed border-white/40 rounded-[50%] flex items-center justify-center">
                  <div className="text-center text-white">
                    <Scan className="w-16 h-16 mx-auto mb-4 opacity-60" />
                    <p className="text-sm font-medium">Đặt khuôn mặt vào khung</p>
                    <p className="text-xs mt-2 opacity-75">Camera sẽ tự động quét</p>
                  </div>
                </div>
              ) : (
                <div className="w-64 h-80 border-4 border-[#90533A] rounded-[50%] flex items-center justify-center animate-pulse">
                  <div className="text-center text-white">
                    <div className="relative mx-auto mb-4">
                      <Scan className="w-16 h-16 text-[#CAB9A4]" />
                      <div className="absolute inset-0 border-4 border-[#CAB9A4] rounded-full animate-ping" />
                    </div>
                    <p className="text-sm font-medium">Đang quét khuôn mặt...</p>
                    <p className="text-xs mt-2 opacity-75">Vui lòng giữ nguyên</p>
                  </div>
                </div>
              )}
            </div>

            {/* Scanning Line Animation */}
            {isScanning && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-1 bg-[#90533A] animate-pulse" 
                     style={{ 
                       animation: 'scan 2s ease-in-out infinite',
                       boxShadow: '0 0 20px rgba(144, 83, 58, 0.8)'
                     }} 
                />
              </div>
            )}
          </div>
        </Card>

        {/* Instructions */}
        <Card padding="md" className="mb-6 bg-[rgba(202,185,164,0.15)] border-[rgba(202,185,164,0.4)]">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-[#90533A]" />
            Hướng dẫn xác thực:
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">•</span>
              <span>Đặt khuôn mặt vào giữa khung hình</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">•</span>
              <span>Đảm bảo có đủ ánh sáng</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">•</span>
              <span>Nhìn thẳng vào camera</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#90533A] mt-0.5">•</span>
              <span>Không đeo kính hoặc khẩu trang</span>
            </li>
          </ul>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={handleStartVerification}
            disabled={isScanning}
            leftIcon={<Scan className="w-5 h-5" />}
          >
            {isScanning ? 'Đang xác thực...' : 'Bắt đầu xác thực khuôn mặt'}
          </Button>

          {isDemoMode && !isScanning && (
            <>
              <Button
                fullWidth
                variant="secondary"
                onClick={handleDemoSuccess}
              >
                Giả lập thành công (Demo)
              </Button>

              <button
                onClick={handleBypass}
                className="w-full text-center text-sm text-gray-600 hover:text-gray-900 py-2"
              >
                Bỏ qua FaceID (Demo)
              </button>
            </>
          )}
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(-150px); }
          50% { transform: translateY(150px); }
        }
      `}</style>
    </div>
  );
}