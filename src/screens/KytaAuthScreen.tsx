import React, { useState } from 'react';
import { X, ChevronDown, Globe } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { useApp } from '../context/AppContext';
import { mockRefundableBookingForms } from '../data/mockData';

export function KytaAuthScreen() {
  const { setCurrentScreen, goBack, user } = useApp();
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  const rbfId = localStorage.getItem('selectedRBFId') || '1';
  const form = mockRefundableBookingForms.find(f => f.id === rbfId);

  if (!form) {
    goBack();
    return null;
  }

  const handleContinue = () => {
    // Show terms modal before proceeding
    setShowTermsModal(true);
  };

  const handleTermsAccept = () => {
    if (termsAccepted) {
      setShowTermsModal(false);
      // Navigate to verify code screen
      setCurrentScreen('kyta-verify-code');
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const isAtBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 10;
    if (isAtBottom && !hasScrolledToBottom) {
      setHasScrolledToBottom(true);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* KYTA Header */}
      <div className="bg-gradient-to-r from-[#00289B] to-[#004BB5] px-6 pt-12 pb-6">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={goBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>
          
          {/* Language Selector (UI only) */}
          <button className="flex items-center gap-2 px-3 py-1.5 bg-white/20 rounded-lg text-white text-sm">
            <Globe className="w-4 h-4" />
            <span>VI</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center mb-2">
          <div className="inline-block p-3 bg-white/20 rounded-2xl mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-[#00289B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">KYTA Document Access</h1>
          <p className="text-white/90 text-sm">Xác thực truy cập tài liệu</p>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-6 py-6">
        {/* Helper Note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800 text-center">
            ℹ️ Thông tin được tự động điền để xác thực truy cập
          </p>
        </div>

        {/* Document Info */}
        <div className="mb-6 pb-6 border-b border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Tên tài liệu</p>
          <p className="font-semibold text-gray-900 text-sm">{form.documentName}</p>
        </div>

        <div className="space-y-4">
          {/* Email / Phone Number (Prefilled, Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email / Số điện thoại
            </label>
            <div className="relative">
              <input
                type="text"
                value={user?.email || 'nguyen.van.anh@email.com'}
                readOnly
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 cursor-not-allowed"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Tự động điền từ hệ thống</p>
          </div>

          {/* Access Code (Prefilled, Read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mã truy cập (Access Code)
            </label>
            <div className="relative">
              <input
                type="text"
                value={form.accessCode}
                readOnly
                className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg font-bold text-2xl text-center text-gray-900 tracking-wider cursor-not-allowed"
              />
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-1">Tự động điền từ email của bạn</p>
          </div>

          {/* Continue Button */}
          <div className="pt-4">
            <Button
              fullWidth
              onClick={handleContinue}
            >
              Tiếp tục
            </Button>
          </div>

          {/* Security Notice */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-4">
            <p className="text-xs text-gray-600 text-center">
              🔒 Kết nối được bảo mật bởi KYTA E-Signature Platform
            </p>
          </div>
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">
                Chính sách bảo mật dữ liệu cá nhân
              </h3>
              <button
                onClick={() => {
                  setShowTermsModal(false);
                  setHasScrolledToBottom(false);
                  setTermsAccepted(false);
                }}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Scrollable Terms Content */}
            <div
              className="flex-1 overflow-y-auto p-6 space-y-4"
              onScroll={handleScroll}
            >
              <div className="prose prose-sm max-w-none">
                <h4 className="font-semibold text-gray-900 mb-2">1. Thu thập thông tin</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  CapitaLand thu thập và xử lý các thông tin cá nhân bao gồm họ tên, số CMND/CCCD, 
                  địa chỉ email, số điện thoại và các thông tin khác cần thiết cho việc ký kết hợp đồng điện tử.
                </p>

                <h4 className="font-semibold text-gray-900 mb-2">2. Mục đích sử dụng</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Thông tin của bạn sẽ được sử dụng để:
                </p>
                <ul className="list-disc pl-5 text-gray-700 text-sm space-y-2 mb-4">
                  <li>Xác thực danh tính khi ký kết tài liệu điện tử</li>
                  <li>Quản lý và lưu trữ hồ sơ hợp đồng</li>
                  <li>Liên hệ và cung cấp dịch vụ hỗ trợ khách hàng</li>
                  <li>Tuân thủ các yêu cầu pháp lý</li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-2">3. Bảo vệ thông tin</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  CapitaLand cam kết bảo vệ thông tin cá nhân của bạn bằng các biện pháp bảo mật kỹ thuật 
                  và tổ chức phù hợp. Chúng tôi sử dụng nền tảng ký điện tử KYTA được chứng nhận và tuân thủ 
                  các tiêu chuẩn bảo mật quốc tế.
                </p>

                <h4 className="font-semibold text-gray-900 mb-2">4. Chia sẻ thông tin</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Thông tin của bạn sẽ chỉ được chia sẻ với:
                </p>
                <ul className="list-disc pl-5 text-gray-700 text-sm space-y-2 mb-4">
                  <li>Các đơn vị trong hệ thống CapitaLand</li>
                  <li>Đối tác cung cấp dịch vụ ký điện tử (KYTA)</li>
                  <li>Cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp</li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-2">5. Quyền của bạn</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Bạn có quyền:
                </p>
                <ul className="list-disc pl-5 text-gray-700 text-sm space-y-2 mb-4">
                  <li>Truy cập và xem thông tin cá nhân của mình</li>
                  <li>Yêu cầu chỉnh sửa thông tin không chính xác</li>
                  <li>Rút lại sự đồng ý (trong một số trường hợp cụ thể)</li>
                  <li>Khiếu nại về việc xử lý thông tin cá nhân</li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-2">6. Thời gian lưu trữ</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Thông tin sẽ được lưu trữ theo quy định pháp luật về lưu trữ hồ sơ, tối thiểu 10 năm 
                  kể từ ngày ký kết hợp đồng hoặc cho đến khi có yêu cầu xóa hợp lệ từ bạn.
                </p>

                <h4 className="font-semibold text-gray-900 mb-2">7. Liên hệ</h4>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Nếu có bất kỳ thắc mắc nào về chính sách này, vui lòng liên hệ:
                </p>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  Email: privacy@capitaland.com<br />
                  Hotline: 1900-xxxx
                </p>

                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mt-6">
                  <p className="text-sm text-blue-900 font-medium">
                    📜 Vui lòng đọc kỹ toàn bộ nội dung trước khi đồng ý
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t border-gray-200 space-y-4">
              {/* Checkbox */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  disabled={!hasScrolledToBottom}
                  className="mt-1 w-5 h-5 text-[#00289B] border-gray-300 rounded focus:ring-[#00289B] disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <span className={`text-sm ${hasScrolledToBottom ? 'text-gray-700' : 'text-gray-400'}`}>
                  Tôi đã đọc, hiểu rõ và đồng ý với các điều khoản bảo mật dữ liệu cá nhân, 
                  bao gồm việc sử dụng thông tin CMND/CCCD cho mục đích xác thực và ký kết hợp đồng điện tử.
                </span>
              </label>

              {!hasScrolledToBottom && (
                <p className="text-xs text-amber-600 text-center">
                  ⚠️ Vui lòng cuộn xuống cuối trang để đồng ý
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowTermsModal(false);
                    setHasScrolledToBottom(false);
                    setTermsAccepted(false);
                  }}
                  className="flex-1"
                >
                  Hủy
                </Button>
                <Button
                  onClick={handleTermsAccept}
                  disabled={!termsAccepted}
                  className="flex-1"
                >
                  Đồng ý
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
