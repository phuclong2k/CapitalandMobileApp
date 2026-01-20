import React, { useState } from 'react';
import { CheckCircle2, Edit3, IdCard } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useApp } from '../context/AppContext';

export function CCCDStep2Screen() {
  const { goBack, setCurrentScreen } = useApp();
  const isDemoMode = localStorage.getItem('cccd-demo-mode') === 'true';

  // Mock extracted data
  const [formData] = useState({
    fullName: 'NGUYỄN VĂN AN',
    dateOfBirth: '15/03/1990',
    cccdNumber: '001234567890',
    issueDate: '20/05/2020',
    issuePlace: 'Cục Cảnh sát ĐKQL cư trú và DLQG về dân cư',
    address: '123 Nguyễn Huệ, Phường Bến Nghé, Quận 1, TP.HCM'
  });

  const handleConfirm = () => {
    setCurrentScreen('cccd-step-3');
  };

  const handleBypass = () => {
    setCurrentScreen('cccd-step-3');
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
            <span className="text-sm font-medium text-[#90533A]">Bước 2/4</span>
            <span className="text-sm text-gray-500">Xác nhận thông tin</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#90533A] rounded-full" style={{ width: '50%' }} />
          </div>
        </div>

        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Xác nhận thông tin</h2>
              <p className="text-sm text-gray-600">Kiểm tra thông tin đã trích xuất</p>
            </div>
          </div>
        </div>

        {/* CCCD Preview */}
        <Card padding="md" className="mb-6 bg-gradient-to-br from-[rgba(202,185,164,0.2)] to-[rgba(202,185,164,0.3)]">
          <div className="flex items-center gap-3 mb-3">
            <IdCard className="w-5 h-5 text-[#90533A]" />
            <h3 className="font-semibold text-gray-900">Hình ảnh CCCD</h3>
            {isDemoMode && <Badge variant="warning" size="sm">Demo</Badge>}
          </div>
          
          <div className="aspect-[1.586/1] bg-gradient-to-br from-[rgba(202,185,164,0.25)] to-[rgba(202,185,164,0.35)] rounded-lg flex items-center justify-center border-2 border-[rgba(202,185,164,0.5)]">
            <div className="text-center">
              <IdCard className="w-16 h-16 text-[#90533A] mx-auto mb-2" />
              <p className="text-sm text-[#382C25] font-medium">
                {isDemoMode ? 'Dữ liệu mẫu (Demo)' : 'CCCD đã tải lên'}
              </p>
            </div>
          </div>
        </Card>

        {/* Extracted Information */}
        <Card padding="md" className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Thông tin đã trích xuất</h3>
            <button className="flex items-center gap-1 text-sm text-[#90533A] font-medium">
              <Edit3 className="w-4 h-4" />
              Chỉnh sửa
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs text-gray-500 font-medium">Họ và tên</label>
              <p className="text-sm font-semibold text-gray-900 mt-1">{formData.fullName}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">Ngày sinh</label>
                <p className="text-sm font-semibold text-gray-900 mt-1">{formData.dateOfBirth}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Số CCCD</label>
                <p className="text-sm font-semibold text-gray-900 mt-1">{formData.cccdNumber}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-500 font-medium">Ngày cấp</label>
                <p className="text-sm font-semibold text-gray-900 mt-1">{formData.issueDate}</p>
              </div>
              <div>
                <label className="text-xs text-gray-500 font-medium">Nơi cấp</label>
                <p className="text-sm text-gray-900 mt-1 line-clamp-2">{formData.issuePlace}</p>
              </div>
            </div>

            <div>
              <label className="text-xs text-gray-500 font-medium">Địa chỉ thường trú</label>
              <p className="text-sm text-gray-900 mt-1">{formData.address}</p>
            </div>
          </div>
        </Card>

        {/* Notice */}
        <Card padding="md" className="mb-6 bg-amber-50 border-amber-200">
          <p className="text-sm text-amber-900">
            <strong>Lưu ý:</strong> Vui lòng kiểm tra kỹ thông tin trước khi xác nhận. 
            Thông tin này sẽ được sử dụng để xác thực tài khoản của bạn.
          </p>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            fullWidth
            onClick={handleConfirm}
          >
            Xác nhận thông tin
          </Button>

          {isDemoMode && (
            <button
              onClick={handleBypass}
              className="w-full text-center text-sm text-gray-600 hover:text-gray-900 py-2"
            >
              Bỏ qua bước xác thực thông tin (Demo)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}