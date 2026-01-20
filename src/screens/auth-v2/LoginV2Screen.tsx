import React, { useState } from 'react';
import { CreditCard, Fingerprint, ArrowLeft, Mail, Shield, Building2, Calendar } from 'lucide-react';
import { HeroSection, BottomSheet, AuthInput, AuthButton } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageToggle } from '../../components/ui/LanguageToggle';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

type CustomerType = 'individual' | 'corporate';

export function LoginV2Screen() {
  const { setCurrentScreen, setUser } = useApp();
  const { t } = useLanguage();
  const [customerType, setCustomerType] = useState<CustomerType>('individual');
  
  // Individual fields
  const [cccd, setCccd] = useState('');
  
  // Corporate fields
  const [businessRegistration, setBusinessRegistration] = useState('');
  const [issueDate, setIssueDate] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateCCCD = (value: string) => {
    if (value && value.length > 0 && value.length !== 12) {
      setError('CCCD phải có 12 chữ số');
      return false;
    }
    if (value && !/^\d+$/.test(value)) {
      setError('CCCD chỉ được chứa số');
      return false;
    }
    setError('');
    return true;
  };

  const validateBusinessRegistration = (value: string) => {
    // Business registration is typically 10-13 digits
    if (value && value.length > 0 && (value.length < 10 || value.length > 13)) {
      setError('Mã số doanh nghiệp phải từ 10-13 chữ số');
      return false;
    }
    if (value && !/^\d+$/.test(value)) {
      setError('Mã số doanh nghiệp chỉ được chứa số');
      return false;
    }
    setError('');
    return true;
  };

  const handleSendOTP = () => {
    setError('');

    if (customerType === 'individual') {
      if (!cccd) {
        setError('Vui lòng nhập số CCCD');
        return;
      }
      if (cccd.length !== 12) {
        setError('CCCD phải có 12 chữ số');
        return;
      }
    } else {
      if (!businessRegistration) {
        setError('Vui lòng nhập giấy chứng nhận đăng ký kinh doanh');
        return;
      }
      if (businessRegistration.length < 10 || businessRegistration.length > 13) {
        setError('Mã số doanh nghiệp phải từ 10-13 chữ số');
        return;
      }
      if (!issueDate) {
        setError('Vui lòng nhập ngày cấp');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      if (customerType === 'individual') {
        localStorage.setItem('loginCustomerType', 'individual');
        localStorage.setItem('loginCCCD', cccd);
        localStorage.setItem('registeredEmail', 'nguyen.van.an@email.com');
      } else {
        localStorage.setItem('loginCustomerType', 'corporate');
        localStorage.setItem('loginBusinessRegistration', businessRegistration);
        localStorage.setItem('loginIssueDate', issueDate);
        localStorage.setItem('registeredEmail', 'company@business.com.vn');
      }
      
      setLoading(false);
      setCurrentScreen('auth-v2-login-otp');
    }, 1500);
  };

  const handleBiometric = () => {
    setUser({
      id: '1',
      type: 'customer',
      customerType: 'individual',
      name: 'Nguyễn Văn An',
      email: 'nguyen.van.an@email.com',
      phone: '+84 912 345 678',
      hasBiometric: true,
      tier: 'Gold',
      points: 158,
      cccd: '079094008245'
    });
    localStorage.setItem('hasSession', 'true');
    setCurrentScreen('customer-home');
  };

  const isFormValid = () => {
    if (customerType === 'individual') {
      return cccd.length === 12;
    } else {
      return businessRegistration.length >= 10 && 
             businessRegistration.length <= 13 && 
             issueDate !== '';
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#90533A] via-[#A05D42] to-[#90533A] pt-safe">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setCurrentScreen('auth-v2-welcome')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-white font-semibold text-lg">Đăng nhập</h2>
            <div className="flex items-center">
              <LanguageToggle variant="inline" showIcon={false} showLabel={false} />
            </div>
          </div>

          {/* Logo and Welcome */}
          <div className="px-6 py-12 text-center">
            <div className="flex justify-center mb-6">
              <img
                src={capitaOneLogo}
                alt="CapitaOne"
                className="h-16 w-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">
              Chào mừng trở lại
            </h1>
            <p 
              className="text-white/90 text-lg"
              style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
            >
              Đăng nhập vào tài khoản
            </p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 -mt-6">
        <div className="bg-white rounded-t-3xl shadow-lg min-h-full">
          <div className="px-6 pt-8 pb-6">
            <div className="space-y-5">
              {/* Customer Type Tabs */}
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-3">
                  Loại khách hàng
                </label>
                <div className="grid grid-cols-2 gap-3 p-1 bg-gray-100 rounded-xl">
                  <button
                    onClick={() => {
                      setCustomerType('individual');
                      setError('');
                    }}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                      customerType === 'individual'
                        ? 'bg-white text-[#90533A] shadow-md'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    Cá nhân
                  </button>
                  <button
                    onClick={() => {
                      setCustomerType('corporate');
                      setError('');
                    }}
                    className={`flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                      customerType === 'corporate'
                        ? 'bg-white text-[#90533A] shadow-md'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    Doanh nghiệp
                  </button>
                </div>
              </div>

              {/* Individual Form */}
              {customerType === 'individual' && (
                <>
                  <div>
                    <AuthInput
                      label="CCCD"
                      type="tel"
                      placeholder="Nhập số CCCD của bạn"
                      value={cccd}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        if (value.length <= 12) {
                          setCccd(value);
                          validateCCCD(value);
                          setError('');
                        }
                      }}
                      onBlur={() => validateCCCD(cccd)}
                      icon={<CreditCard className="w-5 h-5" />}
                      error={error}
                    />
                    {!error && (
                      <p className="text-xs text-gray-500 mt-2 ml-1">
                        Sử dụng CCCD đã đăng ký trong hồ sơ PSS của bạn
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* Corporate Form */}
              {customerType === 'corporate' && (
                <>
                  <div>
                    <AuthInput
                      label="Giấy chứng nhận đăng ký kinh doanh"
                      type="tel"
                      placeholder="Nhập mã số doanh nghiệp"
                      value={businessRegistration}
                      onChange={(e) => {
                        const value = e.target.value.replace(/\D/g, '');
                        if (value.length <= 13) {
                          setBusinessRegistration(value);
                          validateBusinessRegistration(value);
                          setError('');
                        }
                      }}
                      onBlur={() => validateBusinessRegistration(businessRegistration)}
                      icon={<Building2 className="w-5 h-5" />}
                      error={error}
                    />
                    {!error && (
                      <p className="text-xs text-gray-500 mt-2 ml-1">
                        Mã số đã đăng ký trong hồ sơ PSS của doanh nghiệp
                      </p>
                    )}
                  </div>

                  <div>
                    <AuthInput
                      label="Ngày cấp"
                      type="date"
                      placeholder="dd/mm/yyyy"
                      value={issueDate}
                      onChange={(e) => {
                        setIssueDate(e.target.value);
                        setError('');
                      }}
                      icon={<Calendar className="w-5 h-5" />}
                    />
                    <p className="text-xs text-gray-500 mt-2 ml-1">
                      Ngày cấp giấy chứng nhận đăng ký kinh doanh
                    </p>
                  </div>
                </>
              )}

              {/* Email Info Banner */}
              <div className="flex items-start gap-3 p-4 bg-[rgba(202,185,164,0.15)] border border-[rgba(202,185,164,0.4)] rounded-2xl">
                <Mail className="w-5 h-5 text-[#90533A] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-900 font-medium mb-1">
                    Xác thực qua Email
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Chúng tôi sẽ gửi mã xác thực đến email đã đăng ký trong hồ sơ PSS của {customerType === 'individual' ? 'bạn' : 'doanh nghiệp'} để đảm bảo an toàn.
                  </p>
                </div>
              </div>

              {/* Continue Button */}
              <AuthButton
                onClick={handleSendOTP}
                loading={loading}
                disabled={!isFormValid()}
              >
                Tiếp tục
              </AuthButton>

              {/* Divider */}
              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-4 bg-white text-sm text-gray-500">Hoặc đăng nhập với</span>
                </div>
              </div>

              {/* Biometric Login */}
              <AuthButton
                variant="secondary"
                icon={<Fingerprint className="w-5 h-5" />}
                onClick={handleBiometric}
              >
                Face ID / Touch ID
              </AuthButton>

              {/* Sign Up Link */}
              <div className="text-center pt-4">
                <span className="text-gray-600">Chưa có tài khoản? </span>
                <button
                  onClick={() => setCurrentScreen('auth-v2-register-entry')}
                  className="text-[#90533A] font-semibold hover:underline"
                >
                  Đăng ký
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}