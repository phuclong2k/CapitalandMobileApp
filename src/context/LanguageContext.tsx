import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'vi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Check localStorage first, default to Vietnamese
    const saved = localStorage.getItem('appLanguage') as Language;
    return saved || 'vi';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('appLanguage', lang);
  };

  // Translation function
  const t = (key: string): string => {
    const keys = key.split('.');
    let value: any = translations[language];
    
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

// Translations object
const translations: Record<Language, any> = {
  vi: {
    // Common
    common: {
      continue: 'Tiếp tục',
      cancel: 'Hủy',
      back: 'Quay lại',
      save: 'Lưu',
      edit: 'Chỉnh sửa',
      delete: 'Xóa',
      confirm: 'Xác nhận',
      search: 'Tìm kiếm',
      filter: 'Lọc',
      viewAll: 'Xem tất cả',
      viewDetails: 'Xem chi tiết',
      loading: 'Đang tải...',
      error: 'Lỗi',
      success: 'Thành công',
      submit: 'Gửi',
      close: 'Đóng',
      or: 'Hoặc',
      and: 'Và',
    },

    // Welcome Screen
    welcome: {
      title: 'Chào mừng đến với',
      subtitle: 'Trải nghiệm cuộc sống đẳng cấp cùng CapitaLand',
      tagline: 'Nơi phong cách sống gặp gỡ sự sang trọng',
      existingCustomer: 'Khách hàng hiện tại',
      existingCustomerDesc: 'Đăng nhập bằng CCCD và mật khẩu để quản lý căn hộ của bạn',
      visitor: 'Khách tham quan',
      visitorDesc: 'Nhập số điện thoại để duyệt dự án và yêu cầu tư vấn',
      browseAsVisitor: 'Duyệt với tư cách khách',
    },

    // Login
    login: {
      title: 'Đăng nhập',
      welcomeBack: 'Chào mừng trở lại',
      signInToAccount: 'Đăng nhập vào tài khoản của bạn',
      cccd: 'CCCD',
      cccdPlaceholder: 'Nhập số CCCD của bạn',
      cccdHelper: 'Sử dụng CCCD đã đăng ký trong hồ sơ PSS của bạn',
      password: 'Mật khẩu',
      passwordPlaceholder: 'Nhập mật khẩu của bạn',
      forgotPassword: 'Quên mật khẩu?',
      loginButton: 'Đăng nhập',
      orContinueWith: 'Hoặc tiếp tục với',
      biometric: 'Face ID / Touch ID',
      noAccount: 'Chưa có tài khoản?',
      signUp: 'Đăng ký',
      cccdError: 'CCCD phải có 12 chữ số',
      cccdOnlyNumbers: 'CCCD chỉ được chứa số',
      fillAllFields: 'Vui lòng điền đầy đủ thông tin',
    },

    // Visitor Phone
    visitorPhone: {
      title: 'Truy cập khách',
      welcomeTitle: 'Chào mừng đến CapitaLand',
      subtitle: 'Khám phá các dự án cao cấp của chúng tôi',
      phoneLabel: 'Số điện thoại',
      phonePlaceholder: '0912 345 678',
      phoneHelper: 'Nhập số điện thoại di động Việt Nam (10 chữ số)',
      emailLabel: 'Địa chỉ Email',
      emailPlaceholder: 'email@example.com',
      emailHelper: 'Chúng tôi sẽ gửi mã xác thực đến email này',
      privacyTitle: 'Quyền riêng tư của bạn được bảo vệ',
      privacyText: 'Chúng tôi sử dụng số điện thoại và email của bạn để xác thực danh tính và gửi thông tin dự án. Dữ liệu của bạn được bảo vệ theo chính sách bảo mật của chúng tôi.',
      haveAccount: 'Đã có tài khoản?',
      signIn: 'Đăng nhập',
      enterPhone: 'Vui lòng nhập số điện thoại',
      validPhone: 'Vui lòng nhập số điện thoại hợp lệ gồm 10 chữ số',
      enterEmail: 'Vui lòng nhập địa chỉ email',
      validEmail: 'Vui lòng nhập địa chỉ email hợp lệ',
    },

    // Visitor OTP
    visitorOtp: {
      title: 'Xác thực',
      verifyEmail: 'Xác thực Email',
      codeSentTo: 'Chúng tôi đã gửi mã 6 chữ số đến',
      verificationCode: 'Mã xác thực',
      resendCode: 'Gửi lại mã',
      resendIn: 'Gửi lại mã sau',
      verifyButton: 'Xác thực & Tiếp tục',
      skipVerification: 'Bỏ qua xác thực (Dev)',
      didntReceive: 'Không nhận được mã?',
      changeEmail: 'Đổi Email',
      enterComplete: 'Vui lòng nhập đầy đủ mã 6 chữ số',
      invalidCode: 'Mã xác thực không hợp lệ. Vui lòng thử lại.',
    },

    // Bottom Navigation
    nav: {
      home: 'Trang chủ',
      apartments: 'Căn hộ',
      loyalty: 'Ưu đãi',
      notifications: 'Thông báo',
      inbox: 'Hộp thư',
      account: 'Tài khoản',
    },

    // Customer Home
    customerHome: {
      welcome: 'Xin chào',
      subtitle: 'Chào mừng trở lại CapitaLand',
      myApartments: 'Căn hộ của tôi',
      viewAll: 'Xem tất cả',
      quickActions: 'Thao tác nhanh',
      payBills: 'Thanh toán hóa đơn',
      submitRequest: 'Gửi yêu cầu',
      bookFacility: 'Đặt tiện ích',
      viewDocuments: 'Xem tài liệu',
      announcements: 'Thông báo',
      loyaltyProgram: 'Chương trình khách hàng thân thiết',
      yourTier: 'Hạng của bạn',
      points: 'Điểm',
      viewRewards: 'Xem phần thưởng',
      exploreProjects: 'Khám phá các dự án',
      ourProjects: 'Dự án của chúng tôi',
      projectsDesc: 'Khám phá danh mục bất động sản cao cấp của chúng tôi',
      browseProjects: 'Duyệt dự án',
    },

    // Visitor Home
    visitorHome: {
      welcome: 'Chào mừng đến',
      subtitle: 'Khám phá các dự án cao cấp của chúng tôi',
      featuredProjects: 'Dự án nổi bật',
      viewAllProjects: 'Xem tất cả dự án',
      whyChoose: 'Tại sao chọn CapitaLand?',
      qualityTitle: 'Chất lượng cao cấp',
      qualityDesc: 'Tiêu chuẩn xây dựng và hoàn thiện đẳng cấp thế giới',
      locationTitle: 'Vị trí đắc địa',
      locationDesc: 'Các dự án tại vị trí chiến lược trên toàn Việt Nam',
      trustTitle: 'Thương hiệu uy tín',
      trustDesc: 'Hơn 30 năm kinh nghiệm phát triển bất động sản',
      getStarted: 'Bắt đầu',
      requestConsultation: 'Yêu cầu tư vấn',
      scheduleVisit: 'Đặt lịch tham quan',
      downloadBrochure: 'Tải tài liệu',
    },

    // Projects
    projects: {
      title: 'Dự án của chúng tôi',
      searchPlaceholder: 'Tìm kiếm theo tên, vị trí...',
      projectsFound: 'dự án được tìm thấy',
      project: 'dự án',
      noProjects: 'Không tìm thấy dự án',
      adjustSearch: 'Thử điều chỉnh tìm kiếm của bạn',
      clearSearch: 'Xóa tìm kiếm',
      nowSelling: 'Đang mở bán',
      launchingSoon: 'Sắp ra mắt',
      soldOut: 'Đã bán hết',
      completed: 'Đã hoàn thành',
    },

    // Account
    account: {
      title: 'Hồ sơ',
      profile: 'Hồ sơ',
      personalInfo: 'Thông tin cá nhân',
      accountInfo: 'Thông tin tài khoản',
      name: 'Họ và tên',
      cccd: 'CCCD',
      phone: 'Số điện thoại',
      email: 'Email',
      homeAddress: 'Địa chỉ nhà',
      changePassword: 'Đổi mật khẩu',
      biometricLogin: 'Đăng nhập sinh trắc học',
      language: 'Ngôn ngữ',
      vietnamese: 'Tiếng Việt',
      english: 'English',
      personalDataConsent: 'Đồng ý dữ liệu cá nhân',
      granted: 'Đã cấp',
      termsConditions: 'Điều khoản & Điều kiện',
      privacyPolicy: 'Chính sách bảo mật',
      helpCenter: 'Trung tâm trợ giúp & FAQ',
      contactSupport: 'Liên hệ hỗ trợ',
      logout: 'Đăng xuất',
      version: 'Capital Resident',
    },

    // Loyalty
    loyalty: {
      title: 'Khách hàng thân thiết',
      yourTier: 'Hạng của bạn',
      totalPoints: 'Tổng điểm',
      pointsToNext: 'Điểm để lên hạng tiếp theo',
      earnPoints: 'Cách tích điểm',
      payBills: 'Thanh toán hóa đơn',
      referFriends: 'Giới thiệu bạn bè',
      attendEvents: 'Tham gia sự kiện',
      rewards: 'Phần thưởng',
      redeem: 'Đổi thưởng',
      redeemNow: 'Đổi ngay',
      transactions: 'Lịch sử giao dịch',
      earned: 'Tích',
      redeemed: 'Đổi',
      pointsEarned: 'điểm tích lũy',
      pointsRedeemed: 'điểm đã đổi',
    },

    // Notifications
    notifications: {
      title: 'Thông báo',
      markAllRead: 'Đánh dấu tất cả đã đọc',
      noNotifications: 'Không có thông báo',
      allCaughtUp: 'Bạn đã xem hết thông báo!',
      new: 'Mới',
      today: 'Hôm nay',
      yesterday: 'Hôm qua',
      thisWeek: 'Tuần này',
      older: 'Cũ hơn',
    },

    // My Apartments
    myApartments: {
      title: 'Căn hộ của tôi',
      noApartments: 'Chưa có căn hộ',
      addApartment: 'Thêm căn hộ',
      unit: 'Căn',
      floor: 'Tầng',
      area: 'Diện tích',
      status: 'Trạng thái',
      active: 'Đang sở hữu',
      rented: 'Đang cho thuê',
      quickActions: 'Thao tác nhanh',
      payBills: 'Thanh toán',
      maintenance: 'Bảo trì',
      documents: 'Tài liệu',
    },

    // Project Detail
    projectDetail: {
      overview: 'Tổng quan',
      amenities: 'Tiện ích',
      location: 'Vị trí',
      gallery: 'Thư viện ảnh',
      floorPlans: 'Mặt bằng',
      pricing: 'Bảng giá',
      requestInfo: 'Yêu cầu thông tin',
      scheduleVisit: 'Đặt lịch tham quan',
      downloadBrochure: 'Tải tài liệu',
      features: 'Đặc điểm nổi bật',
      developer: 'Chủ đầu tư',
      completionDate: 'Ngày hoàn thành',
      totalUnits: 'Tổng số căn',
      availableUnits: 'Căn còn lại',
    },

    // Errors
    errors: {
      somethingWrong: 'Đã xảy ra lỗi',
      tryAgain: 'Vui lòng thử lại',
      networkError: 'Lỗi kết nối mạng',
      invalidInput: 'Thông tin không hợp lệ',
      required: 'Trường này là bắt buộc',
    },
  },

  en: {
    // Common
    common: {
      continue: 'Continue',
      cancel: 'Cancel',
      back: 'Back',
      save: 'Save',
      edit: 'Edit',
      delete: 'Delete',
      confirm: 'Confirm',
      search: 'Search',
      filter: 'Filter',
      viewAll: 'View All',
      viewDetails: 'View Details',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      submit: 'Submit',
      close: 'Close',
      or: 'Or',
      and: 'And',
    },

    // Welcome Screen
    welcome: {
      title: 'Welcome to',
      subtitle: 'Experience premium living with CapitaLand',
      tagline: 'Where lifestyle meets luxury',
      existingCustomer: 'Existing Customer',
      existingCustomerDesc: 'Sign in with your CCCD and password to manage your apartments',
      visitor: 'Visitor',
      visitorDesc: 'Enter your phone number to browse projects and request consultations',
      browseAsVisitor: 'Browse as Visitor',
    },

    // Login
    login: {
      title: 'Login',
      welcomeBack: 'Welcome Back',
      signInToAccount: 'Sign in to your account',
      cccd: 'CCCD',
      cccdPlaceholder: 'Enter your CCCD number',
      cccdHelper: 'Use the CCCD registered in your PSS profile',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      forgotPassword: 'Forgot password?',
      loginButton: 'Login',
      orContinueWith: 'Or continue with',
      biometric: 'Face ID / Touch ID',
      noAccount: "Don't have an account?",
      signUp: 'Sign Up',
      cccdError: 'CCCD must be 12 digits',
      cccdOnlyNumbers: 'CCCD must contain only numbers',
      fillAllFields: 'Please fill in all fields',
    },

    // Visitor Phone
    visitorPhone: {
      title: 'Visitor Access',
      welcomeTitle: 'Welcome to CapitaLand',
      subtitle: 'Explore our premium projects',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '0912 345 678',
      phoneHelper: 'Enter your Vietnamese mobile number (10 digits)',
      emailLabel: 'Email Address',
      emailPlaceholder: 'email@example.com',
      emailHelper: "We'll send verification code to this email",
      privacyTitle: 'Your Privacy Matters',
      privacyText: 'We use your phone number and email to verify your identity and send you project information. Your data is protected according to our privacy policy.',
      haveAccount: 'Already have an account?',
      signIn: 'Sign In',
      enterPhone: 'Please enter your phone number',
      validPhone: 'Please enter a valid 10-digit phone number',
      enterEmail: 'Please enter your email address',
      validEmail: 'Please enter a valid email address',
    },

    // Visitor OTP
    visitorOtp: {
      title: 'Verification',
      verifyEmail: 'Verify Your Email',
      codeSentTo: "We've sent a 6-digit code to",
      verificationCode: 'Verification Code',
      resendCode: 'Resend Code',
      resendIn: 'Resend code in',
      verifyButton: 'Verify & Continue',
      skipVerification: 'Skip Verification (Dev)',
      didntReceive: "Didn't receive the code?",
      changeEmail: 'Change Email',
      enterComplete: 'Please enter the complete 6-digit code',
      invalidCode: 'Invalid verification code. Please try again.',
    },

    // Bottom Navigation
    nav: {
      home: 'Home',
      apartments: 'Apartments',
      loyalty: 'Loyalty',
      notifications: 'Notifications',
      inbox: 'Inbox',
      account: 'Account',
    },

    // Customer Home
    customerHome: {
      welcome: 'Hello',
      subtitle: 'Welcome back to CapitaLand',
      myApartments: 'My Apartments',
      viewAll: 'View All',
      quickActions: 'Quick Actions',
      payBills: 'Pay Bills',
      submitRequest: 'Submit Request',
      bookFacility: 'Book Facility',
      viewDocuments: 'View Documents',
      announcements: 'Announcements',
      loyaltyProgram: 'Loyalty Program',
      yourTier: 'Your Tier',
      points: 'Points',
      viewRewards: 'View Rewards',
      exploreProjects: 'Explore Projects',
      ourProjects: 'Our Projects',
      projectsDesc: 'Discover our premium real estate portfolio',
      browseProjects: 'Browse Projects',
    },

    // Visitor Home
    visitorHome: {
      welcome: 'Welcome to',
      subtitle: 'Explore our premium projects',
      featuredProjects: 'Featured Projects',
      viewAllProjects: 'View All Projects',
      whyChoose: 'Why Choose CapitaLand?',
      qualityTitle: 'Premium Quality',
      qualityDesc: 'World-class construction and finishing standards',
      locationTitle: 'Prime Locations',
      locationDesc: 'Strategic locations across Vietnam',
      trustTitle: 'Trusted Brand',
      trustDesc: 'Over 30 years of real estate development experience',
      getStarted: 'Get Started',
      requestConsultation: 'Request Consultation',
      scheduleVisit: 'Schedule a Visit',
      downloadBrochure: 'Download Brochure',
    },

    // Projects
    projects: {
      title: 'Our Projects',
      searchPlaceholder: 'Search by name, location...',
      projectsFound: 'projects found',
      project: 'project',
      noProjects: 'No Projects Found',
      adjustSearch: 'Try adjusting your search',
      clearSearch: 'Clear Search',
      nowSelling: 'Now Selling',
      launchingSoon: 'Launching Soon',
      soldOut: 'Sold Out',
      completed: 'Completed',
    },

    // Account
    account: {
      title: 'Profile',
      profile: 'Profile',
      personalInfo: 'Personal info',
      accountInfo: 'Account info',
      name: 'Name',
      cccd: 'CCCD',
      phone: 'Phone number',
      email: 'E-mail',
      homeAddress: 'Home address',
      changePassword: 'Change password',
      biometricLogin: 'Biometric login',
      language: 'Language',
      vietnamese: 'Tiếng Việt',
      english: 'English',
      personalDataConsent: 'Personal Data Consent',
      granted: 'Granted',
      termsConditions: 'Terms & Conditions',
      privacyPolicy: 'Privacy Policy',
      helpCenter: 'Help Center & FAQs',
      contactSupport: 'Contact Support',
      logout: 'Logout',
      version: 'Capital Resident',
    },

    // Loyalty
    loyalty: {
      title: 'Loyalty Program',
      yourTier: 'Your Tier',
      totalPoints: 'Total Points',
      pointsToNext: 'Points to next tier',
      earnPoints: 'How to Earn Points',
      payBills: 'Pay Bills',
      referFriends: 'Refer Friends',
      attendEvents: 'Attend Events',
      rewards: 'Rewards',
      redeem: 'Redeem',
      redeemNow: 'Redeem Now',
      transactions: 'Transaction History',
      earned: 'Earned',
      redeemed: 'Redeemed',
      pointsEarned: 'points earned',
      pointsRedeemed: 'points redeemed',
    },

    // Notifications
    notifications: {
      title: 'Notifications',
      markAllRead: 'Mark all as read',
      noNotifications: 'No notifications',
      allCaughtUp: "You're all caught up!",
      new: 'New',
      today: 'Today',
      yesterday: 'Yesterday',
      thisWeek: 'This Week',
      older: 'Older',
    },

    // My Apartments
    myApartments: {
      title: 'My Apartments',
      noApartments: 'No apartments',
      addApartment: 'Add Apartment',
      unit: 'Unit',
      floor: 'Floor',
      area: 'Area',
      status: 'Status',
      active: 'Active',
      rented: 'Rented',
      quickActions: 'Quick Actions',
      payBills: 'Pay Bills',
      maintenance: 'Maintenance',
      documents: 'Documents',
    },

    // Project Detail
    projectDetail: {
      overview: 'Overview',
      amenities: 'Amenities',
      location: 'Location',
      gallery: 'Gallery',
      floorPlans: 'Floor Plans',
      pricing: 'Pricing',
      requestInfo: 'Request Info',
      scheduleVisit: 'Schedule Visit',
      downloadBrochure: 'Download Brochure',
      features: 'Key Features',
      developer: 'Developer',
      completionDate: 'Completion Date',
      totalUnits: 'Total Units',
      availableUnits: 'Available Units',
    },

    // Errors
    errors: {
      somethingWrong: 'Something went wrong',
      tryAgain: 'Please try again',
      networkError: 'Network error',
      invalidInput: 'Invalid input',
      required: 'This field is required',
    },
  },
};
