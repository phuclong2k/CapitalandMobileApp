import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, User, Building2, Calendar, CreditCard, Mail, Phone, X, Check } from 'lucide-react';
import { HeroSection, BottomSheet, AuthInput, AuthButton, SegmentedControl } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

type CustomerType = 'individual' | 'business';

export function RegisterEntryV2Screen() {
  const { setCurrentScreen } = useApp();
  const [customerType, setCustomerType] = useState<CustomerType>('individual');
  const [loading, setLoading] = useState(false);
  
  // Modal state
  const [showConsentModal, setShowConsentModal] = useState(false);
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const termsScrollRef = useRef<HTMLDivElement>(null);

  // Individual fields
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [idNumber, setIdNumber] = useState('');

  // Business fields
  const [businessRegNo, setBusinessRegNo] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [businessPhone, setBusinessPhone] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateIndividual = () => {
    const newErrors: Record<string, string> = {};

    if (!phone) newErrors.phone = 'Phone number is required';
    else if (!/^0\d{9}$/.test(phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Invalid phone number';
    }

    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!dob) newErrors.dob = 'Date of birth is required';
    if (!idNumber) newErrors.idNumber = 'ID number is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateBusiness = () => {
    const newErrors: Record<string, string> = {};

    if (!businessRegNo) newErrors.businessRegNo = 'Business registration number is required';
    if (!issueDate) newErrors.issueDate = 'Issue date is required';
    
    if (!businessPhone) newErrors.businessPhone = 'Phone number is required';
    else if (!/^0\d{9}$/.test(businessPhone.replace(/\s+/g, ''))) {
      newErrors.businessPhone = 'Invalid phone number';
    }

    if (!businessEmail) newErrors.businessEmail = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
      newErrors.businessEmail = 'Invalid email address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    const isValid = customerType === 'individual' ? validateIndividual() : validateBusiness();
    
    if (!isValid) return;

    // Open consent modal instead of immediately navigating
    setShowConsentModal(true);
  };

  const handleCloseModal = () => {
    setShowConsentModal(false);
    setHasScrolledToBottom(false);
    setConsentChecked(false);
  };

  const handleAgreeAndSendCode = () => {
    setShowConsentModal(false);
    setLoading(true);
    
    // Simulate API call to send verification code
    setTimeout(() => {
      setLoading(false);
      setHasScrolledToBottom(false);
      setConsentChecked(false);
      
      // Navigate to OTP screen
      setCurrentScreen('auth-v2-register-otp');
      
      // Show success toast
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }, 1500);
  };

  const handleScroll = () => {
    if (termsScrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = termsScrollRef.current;
      if (scrollTop + clientHeight >= scrollHeight) {
        setHasScrolledToBottom(true);
      }
    }
  };

  useEffect(() => {
    if (termsScrollRef.current) {
      termsScrollRef.current.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (termsScrollRef.current) {
        termsScrollRef.current.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section */}
      <HeroSection>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <button
            onClick={() => setCurrentScreen('auth-v2-login')}
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-white font-semibold text-lg">Register</h2>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Hero Content */}
        <div className="px-6 py-8 text-center">
          <div className="w-20 h-20 mx-auto mb-6 bg-white/10 rounded-3xl backdrop-blur-sm flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            Create Your Account
          </h1>
          <p 
            className="text-white/80 text-lg"
            style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
          >
            Join Capital Resident today
          </p>
        </div>
      </HeroSection>

      {/* Form Section */}
      <div className="flex-1 bg-gray-50 overflow-y-auto">
        <BottomSheet>
          <div className="mt-4 space-y-6 pb-8">
            {/* Customer Type Selector */}
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-3">
                Account Type
              </label>
              <SegmentedControl
                options={[
                  { label: 'Individual', value: 'individual' },
                  { label: 'Business', value: 'business' }
                ]}
                value={customerType}
                onChange={(value) => {
                  setCustomerType(value as CustomerType);
                  setErrors({});
                }}
              />
            </div>

            {/* Individual Form */}
            {customerType === 'individual' && (
              <div className="space-y-4">
                <AuthInput
                  label="Phone Number"
                  type="tel"
                  placeholder="0912 345 678"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setErrors({ ...errors, phone: '' });
                  }}
                  error={errors.phone}
                  icon={<Phone className="w-5 h-5" />}
                />

                <AuthInput
                  label="Email Address"
                  type="email"
                  placeholder="your.email@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({ ...errors, email: '' });
                  }}
                  error={errors.email}
                  icon={<Mail className="w-5 h-5" />}
                />

                <AuthInput
                  label="Date of Birth"
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={dob}
                  onChange={(e) => {
                    setDob(e.target.value);
                    setErrors({ ...errors, dob: '' });
                  }}
                  error={errors.dob}
                  icon={<Calendar className="w-5 h-5" />}
                />

                <AuthInput
                  label="ID Number"
                  type="text"
                  placeholder="Enter your ID/Passport number"
                  value={idNumber}
                  onChange={(e) => {
                    setIdNumber(e.target.value);
                    setErrors({ ...errors, idNumber: '' });
                  }}
                  error={errors.idNumber}
                  icon={<CreditCard className="w-5 h-5" />}
                />
              </div>
            )}

            {/* Business Form */}
            {customerType === 'business' && (
              <div className="space-y-4">
                <AuthInput
                  label="Business Registration Number"
                  type="text"
                  placeholder="Enter business registration number"
                  value={businessRegNo}
                  onChange={(e) => {
                    setBusinessRegNo(e.target.value);
                    setErrors({ ...errors, businessRegNo: '' });
                  }}
                  error={errors.businessRegNo}
                  icon={<Building2 className="w-5 h-5" />}
                />

                <AuthInput
                  label="Issue Date"
                  type="text"
                  placeholder="DD/MM/YYYY"
                  value={issueDate}
                  onChange={(e) => {
                    setIssueDate(e.target.value);
                    setErrors({ ...errors, issueDate: '' });
                  }}
                  error={errors.issueDate}
                  icon={<Calendar className="w-5 h-5" />}
                />

                <AuthInput
                  label="Phone Number"
                  type="tel"
                  placeholder="0912 345 678"
                  value={businessPhone}
                  onChange={(e) => {
                    setBusinessPhone(e.target.value);
                    setErrors({ ...errors, businessPhone: '' });
                  }}
                  error={errors.businessPhone}
                  icon={<Phone className="w-5 h-5" />}
                />

                <AuthInput
                  label="Email Address"
                  type="email"
                  placeholder="business.email@example.com"
                  value={businessEmail}
                  onChange={(e) => {
                    setBusinessEmail(e.target.value);
                    setErrors({ ...errors, businessEmail: '' });
                  }}
                  error={errors.businessEmail}
                  icon={<Mail className="w-5 h-5" />}
                />
              </div>
            )}

            {/* Info Note */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-2xl">
              <p className="text-sm text-gray-900 leading-relaxed">
                <span className="font-semibold text-[#00289B]">Note:</span> Only customers who have signed a Sale and Purchase Agreement (SPA) with CapitaLand can register.
              </p>
            </div>

            {/* Continue Button */}
            <AuthButton
              onClick={handleContinue}
              loading={loading}
            >
              Send OTP
            </AuthButton>

            {/* Back to Login */}
            <div className="text-center pt-2">
              <span className="text-gray-600 text-sm">Already have an account? </span>
              <button
                onClick={() => setCurrentScreen('auth-v2-login')}
                className="text-[#00289B] font-semibold text-sm hover:underline"
              >
                Login
              </button>
            </div>
          </div>
        </BottomSheet>
      </div>

      {/* Consent Modal */}
      {showConsentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-6 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Consent & Terms</h3>
              <button
                onClick={handleCloseModal}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Terms Content */}
            <div
              ref={termsScrollRef}
              onScroll={handleScroll}
              className="max-h-96 overflow-y-auto p-6 space-y-4"
            >
              <div className="text-sm text-gray-700 leading-relaxed space-y-4">
                <p className="font-semibold text-gray-900">Terms and Conditions</p>
                
                <p>
                  By registering for Capital Resident App, you agree to share your personal information with CapitaLand for the purpose of account creation, verification, and service delivery.
                </p>

                <p className="font-semibold text-gray-900">Information Collection</p>
                <p>
                  We collect and process your personal data including but not limited to: full name, date of birth, identification number, phone number, email address, and property purchase information. This information is necessary to verify your identity and provide you with our services.
                </p>

                <p className="font-semibold text-gray-900">Data Usage</p>
                <p>
                  Your information will be used to:
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Verify your identity and eligibility for our services</li>
                  <li>Process your account registration and verification</li>
                  <li>Communicate with you regarding your account and services</li>
                  <li>Provide customer support and respond to your inquiries</li>
                  <li>Send you important updates and notifications</li>
                </ul>

                <p className="font-semibold text-gray-900">Data Protection</p>
                <p>
                  We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. Your data is encrypted during transmission and stored securely in our systems.
                </p>

                <p className="font-semibold text-gray-900">Third-Party Sharing</p>
                <p>
                  We may share your information with trusted third-party service providers who assist us in operating our services, conducting our business, or servicing you. These parties are obligated to keep your information confidential.
                </p>

                <p className="font-semibold text-gray-900">Your Rights</p>
                <p>
                  You have the right to access, correct, or delete your personal information at any time. You may also withdraw your consent for data processing, subject to legal and contractual obligations.
                </p>

                <p className="font-semibold text-gray-900">Contact Information</p>
                <p>
                  If you have any questions about these terms or our data practices, please contact us at privacy@capitaland.com or call our customer service hotline.
                </p>

                <p className="text-xs text-gray-500 pt-4">
                  Last updated: January 16, 2026
                </p>
              </div>
            </div>

            {/* Scroll Indicator & Checkbox */}
            <div className="p-6 border-t border-gray-200 space-y-4">
              {!hasScrolledToBottom && (
                <div className="flex items-center gap-2 text-sm text-amber-600 bg-amber-50 px-4 py-2 rounded-xl">
                  <div className="w-2 h-2 bg-amber-600 rounded-full animate-pulse" />
                  <span>Scroll to the end to enable consent</span>
                </div>
              )}

              <label className={`flex items-start gap-3 cursor-pointer ${!hasScrolledToBottom ? 'opacity-50' : ''}`}>
                <input
                  type="checkbox"
                  checked={consentChecked}
                  onChange={(e) => setConsentChecked(e.target.checked)}
                  disabled={!hasScrolledToBottom}
                  className="mt-1 w-5 h-5 rounded border-2 border-gray-300 text-[#90533A] focus:ring-2 focus:ring-[#90533A]/20 disabled:cursor-not-allowed disabled:bg-gray-100"
                />
                <span className="text-sm text-gray-900 leading-relaxed">
                  I agree to share my information and accept the Terms and Conditions
                </span>
              </label>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <AuthButton
                  variant="secondary"
                  onClick={handleCloseModal}
                  fullWidth
                >
                  Cancel
                </AuthButton>
                <AuthButton
                  variant="primary"
                  onClick={handleAgreeAndSendCode}
                  disabled={!consentChecked}
                  fullWidth
                >
                  Agree & Send Code
                </AuthButton>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center gap-3 animate-slide-up">
          <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
            <Check className="w-4 h-4" />
          </div>
          <span className="font-semibold">Verification code sent to your email</span>
        </div>
      )}
    </div>
  );
}