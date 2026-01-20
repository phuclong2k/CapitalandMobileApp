import React from 'react';
import { FileCheck, AlertTriangle, CheckCircle, ExternalLink } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockRefundableBookingForms } from '../data/mockData';

export function RBFDetailScreen() {
  const { goBack, setCurrentScreen } = useApp();

  const rbfId = localStorage.getItem('selectedRBFId') || '1';
  const form = mockRefundableBookingForms.find(f => f.id === rbfId);

  // Check if this form has been signed in this session
  const isSignedInSession = localStorage.getItem(`rbf-${rbfId}-signed`) === 'true';

  if (!form) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <TopBar 
          title="RBF Detail" 
          showBack 
          onBack={goBack}
        />
        <div className="px-6 py-6">
          <Card padding="lg">
            <p className="text-center text-gray-600">Form not found</p>
          </Card>
        </div>
      </div>
    );
  }

  // Use session signed status or original status
  const isSigned = isSignedInSession || form.status === 'Đã ký';

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="RBF Detail" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6 space-y-6">
        {/* Header Icon */}
        <div className="flex justify-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center ${
            isSigned ? 'bg-green-100' : 'bg-amber-100'
          }`}>
            <FileCheck className={`w-10 h-10 ${
              isSigned ? 'text-green-600' : 'text-amber-600'
            }`} />
          </div>
        </div>

        {/* Document Summary Card */}
        <Card padding="lg">
          <div className="space-y-4">
            {/* Tên tài liệu */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Tên tài liệu
              </label>
              <p className="text-base font-semibold text-gray-900">
                {form.documentName}
              </p>
            </div>

            {/* Bước thực hiện */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Bước thực hiện
              </label>
              <p className="text-base font-medium text-gray-900">
                {form.step}
              </p>
            </div>

            {/* Trạng thái */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Trạng thái
              </label>
              <div>
                <Badge 
                  variant={isSigned ? 'success' : 'warning'}
                  size="sm"
                >
                  {form.status}
                </Badge>
                {isSigned && form.signedDate && (
                  <p className="text-sm text-gray-600 mt-2">
                    Signed on {formatDateTime(form.signedDate)}
                  </p>
                )}
              </div>
            </div>

            <div className="border-t border-gray-200 my-4" />

            {/* Booking Number */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Booking Number
              </label>
              <p className="text-base font-medium text-gray-900">
                {form.bookingNumber}
              </p>
            </div>

            {/* Mã truy cập */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Mã truy cập (Access Code)
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-100 px-4 py-3 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900 tracking-wider text-center">
                    {form.accessCode}
                  </p>
                </div>
              </div>
            </div>

            {/* Last Updated */}
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-2">
                Last Updated
              </label>
              <p className="text-sm text-gray-700">
                {formatDateTime(form.lastUpdated)}
              </p>
            </div>
          </div>
        </Card>

        {/* Security Warning */}
        <Card padding="md" className="bg-red-50 border-red-200">
          <div className="flex gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-red-900 mb-1">Lưu ý bảo mật</p>
              <p className="text-sm text-red-800">
                {form.securityNote}
              </p>
            </div>
          </div>
        </Card>

        {/* Signed Confirmation (if signed) */}
        {isSigned && (
          <Card padding="md" className="bg-green-50 border-green-200">
            <div className="flex gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-green-900 mb-1">
                  ✓ Document Signed
                </p>
                <p className="text-sm text-green-800">
                  This document has been successfully signed and processed. You can view it anytime.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Action Button */}
        <div className="space-y-3">
          <Button
            fullWidth
            variant={isSigned ? 'secondary' : 'primary'}
            icon={<ExternalLink className="w-5 h-5" />}
            onClick={() => {
              if (isSigned) {
                // For signed documents, just show alert (could open PDF viewer in real app)
                alert('Opening signed document in viewer...');
              } else {
                // For unsigned documents, navigate to KYTA auth flow
                setCurrentScreen('kyta-auth');
              }
            }}
          >
            {isSigned ? 'Xem tài liệu' : 'Truy cập tài liệu'}
          </Button>

          {isSigned && (
            <p className="text-xs text-center text-gray-500">
              The document is now read-only
            </p>
          )}
        </div>
      </div>
    </div>
  );
}