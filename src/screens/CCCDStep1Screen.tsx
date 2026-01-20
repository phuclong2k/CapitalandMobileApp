import React, { useState } from 'react';
import { Camera, Upload, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';

export function CCCDStep1Screen() {
  const { goBack, setCurrentScreen } = useApp();
  const [demoMode, setDemoMode] = useState(true);
  const [frontUploaded, setFrontUploaded] = useState(false);
  const [backUploaded, setBackUploaded] = useState(false);

  const handleUploadPhoto = () => {
    // Simulate upload process
    if (!frontUploaded) {
      setFrontUploaded(true);
    } else if (!backUploaded) {
      setBackUploaded(true);
      // Auto-proceed after both uploaded
      setTimeout(() => {
        setCurrentScreen('cccd-step-2');
      }, 500);
    }
  };

  const handleUseDemoData = () => {
    // Use demo data and go to step 2
    localStorage.setItem('cccd-demo-mode', 'true');
    setCurrentScreen('cccd-step-2');
  };

  const handleSkipUpload = () => {
    // Skip upload step and go to step 2 with demo data
    localStorage.setItem('cccd-demo-mode', 'true');
    setCurrentScreen('cccd-step-2');
  };

  return (
    <div className="min-h-screen bg-[#E8E8E6]">
      <TopBar 
        title="Xác thực CCCD" 
        showBack 
        onBack={goBack}
        rightAction={
          <button
            onClick={() => setDemoMode(!demoMode)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              demoMode 
                ? 'bg-amber-100 text-amber-700' 
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {demoMode ? 'Demo ON' : 'Demo OFF'}
          </button>
        }
      />

      <div className="px-6 py-6">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[#90533A]">Bước 1/4</span>
            <span className="text-sm text-gray-500">Tải ảnh CCCD</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#90533A] rounded-full" style={{ width: '25%' }} />
          </div>
        </div>

        {/* Instructions */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-[rgba(202,185,164,0.25)] rounded-full flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-[#90533A]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Tải ảnh CCCD</h2>
              <p className="text-sm text-gray-600">Bước 1: Chụp hoặc tải ảnh</p>
            </div>
          </div>
          
          <Card padding="md" className="bg-[rgba(202,185,164,0.15)] border-[rgba(202,185,164,0.4)]">
            <h3 className="font-semibold text-gray-900 mb-2">Hướng dẫn chụp ảnh:</h3>
            <ul className="space-y-1.5 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-[#90533A] mt-0.5">•</span>
                <span>Đặt CCCD trên nền phẳng, có đủ ánh sáng</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#90533A] mt-0.5">•</span>
                <span>Chụp rõ nét, không bị mờ hoặc chói sáng</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#90533A] mt-0.5">•</span>
                <span>Chụp cả 4 góc CCCD trong khung hình</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* Upload Cards */}
        <div className="space-y-4 mb-6">
          {/* Front Side */}
          <Card 
            padding="none" 
            className={`border-2 ${frontUploaded ? 'border-green-500 bg-green-50' : 'border-dashed border-gray-300'}`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Mặt trước CCCD</h3>
                {frontUploaded && (
                  <Badge variant="success" size="sm">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Đã tải lên
                  </Badge>
                )}
              </div>
              
              <div className={`aspect-[1.586/1] rounded-lg flex items-center justify-center ${
                frontUploaded ? 'bg-gray-100' : 'bg-gray-50 border-2 border-dashed border-gray-300'
              }`}>
                {frontUploaded ? (
                  <div className="text-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Mặt trước đã được tải lên</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Chưa tải ảnh</p>
                  </div>
                )}
              </div>
            </div>
          </Card>

          {/* Back Side */}
          <Card 
            padding="none" 
            className={`border-2 ${backUploaded ? 'border-green-500 bg-green-50' : 'border-dashed border-gray-300'}`}
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-gray-900">Mặt sau CCCD</h3>
                {backUploaded && (
                  <Badge variant="success" size="sm">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Đã tải lên
                  </Badge>
                )}
              </div>
              
              <div className={`aspect-[1.586/1] rounded-lg flex items-center justify-center ${
                backUploaded ? 'bg-gray-100' : 'bg-gray-50 border-2 border-dashed border-gray-300'
              }`}>
                {backUploaded ? (
                  <div className="text-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Mặt sau đã được tải lên</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Chưa tải ảnh</p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={handleUploadPhoto}
            leftIcon={<Upload className="w-5 h-5" />}
          >
            {!frontUploaded ? 'Tải ảnh mặt trước' : !backUploaded ? 'Tải ảnh mặt sau' : 'Tiếp tục'}
          </Button>

          {demoMode && (
            <>
              <Button
                fullWidth
                variant="secondary"
                onClick={handleUseDemoData}
              >
                Dùng dữ liệu mẫu (Demo)
              </Button>

              <button
                onClick={handleSkipUpload}
                className="w-full text-center text-sm text-gray-600 hover:text-gray-900 py-2"
              >
                Bỏ qua tải ảnh (Demo)
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}