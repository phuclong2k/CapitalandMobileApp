# 🌐 Capital Resident App - Localization Guide

## Tổng quan

Ứng dụng Capital Resident sử dụng hệ thống i18n (internationalization) với 2 ngôn ngữ:
- **🇻🇳 Tiếng Việt** (mặc định)
- **🇬🇧 English**

## Cấu trúc

### 1. LanguageContext (`/context/LanguageContext.tsx`)

Context chính quản lý ngôn ngữ trong toàn bộ ứng dụng:

```typescript
const { language, setLanguage, t } = useLanguage();

// language: 'vi' | 'en' - ngôn ngữ hiện tại
// setLanguage: (lang) => void - thay đổi ngôn ngữ
// t: (key) => string - hàm dịch chuỗi
```

### 2. Translations Object

Tất cả các translations được lưu trong `LanguageContext.tsx`:

```typescript
const translations = {
  vi: {
    common: { ... },
    welcome: { ... },
    login: { ... },
    // ...
  },
  en: {
    common: { ... },
    welcome: { ... },
    login: { ... },
    // ...
  }
};
```

## Cách sử dụng

### Import hook trong component:

```typescript
import { useLanguage } from '../context/LanguageContext';

export function MyScreen() {
  const { t, language, setLanguage } = useLanguage();
  
  return (
    <div>
      <h1>{t('welcome.title')}</h1>
      <p>{t('welcome.subtitle')}</p>
    </div>
  );
}
```

### Translation Keys

Sử dụng dot notation để truy cập translations:

```typescript
t('common.continue')          // 'Tiếp tục' (vi) | 'Continue' (en)
t('projects.title')           // 'Dự án của chúng tôi' (vi) | 'Our Projects' (en)
t('nav.home')                 // 'Trang chủ' (vi) | 'Home' (en)
t('login.welcomeBack')        // 'Chào mừng trở lại' (vi) | 'Welcome Back' (en)
```

## Danh mục Translations

### Common
- `common.continue`, `common.back`, `common.save`, `common.edit`, etc.

### Navigation
- `nav.home`, `nav.apartments`, `nav.loyalty`, `nav.notifications`, `nav.account`

### Auth Screens
- `welcome.*` - Welcome screen
- `login.*` - Login screen
- `visitorPhone.*` - Visitor phone input
- `visitorOtp.*` - OTP verification

### Main Screens
- `customerHome.*` - Customer home screen
- `visitorHome.*` - Visitor home screen
- `projects.*` - Projects list/detail
- `account.*` - Account settings
- `loyalty.*` - Loyalty program
- `myApartments.*` - My apartments

## Thêm Translations Mới

### Bước 1: Thêm keys vào LanguageContext

```typescript
// Trong /context/LanguageContext.tsx

const translations = {
  vi: {
    // ... existing translations
    newFeature: {
      title: 'Tính năng mới',
      description: 'Mô tả tính năng',
      action: 'Hành động',
    }
  },
  en: {
    // ... existing translations
    newFeature: {
      title: 'New Feature',
      description: 'Feature description',
      action: 'Action',
    }
  }
};
```

### Bước 2: Sử dụng trong component

```typescript
export function NewFeatureScreen() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('newFeature.title')}</h1>
      <p>{t('newFeature.description')}</p>
      <button>{t('newFeature.action')}</button>
    </div>
  );
}
```

## Đổi ngôn ngữ

### Trong Account Screen

User có thể đổi ngôn ngữ trong Account Settings:
- Go to Account → Language
- Chọn 🇻🇳 Tiếng Việt hoặc 🇬🇧 English

### Programmatically

```typescript
const { setLanguage } = useLanguage();

// Đổi sang tiếng Việt
setLanguage('vi');

// Đổi sang English
setLanguage('en');
```

## Default Language

**Ngôn ngữ mặc định: Tiếng Việt (`'vi'`)**

Khi user lần đầu mở app, ngôn ngữ mặc định sẽ là tiếng Việt.

Ngôn ngữ được lưu trong `localStorage` với key `appLanguage`:

```typescript
// Check current language
const currentLang = localStorage.getItem('appLanguage'); // 'vi' | 'en'

// Set language (auto-save to localStorage)
setLanguage('vi'); // hoặc 'en'
```

## Best Practices

### ✅ DO:
- Sử dụng `t()` function cho tất cả user-facing text
- Thêm translations cho cả 2 ngôn ngữ cùng lúc
- Sử dụng semantic keys (ví dụ: `login.welcomeBack` thay vì `text1`)
- Test app với cả 2 ngôn ngữ

### ❌ DON'T:
- Hard-code text trong components
- Quên thêm translation cho 1 trong 2 ngôn ngữ
- Sử dụng keys không rõ nghĩa
- Mix hard-coded text và translated text

## Các màn hình đã localize

✅ **Hoàn tất:**
- ProjectsListScreen (navigation + content)

🔄 **Chưa hoàn tất (cần cập nhật):**
- WelcomeV2Screen
- LoginV2Screen
- VisitorPhoneV2Screen
- VisitorOTPV2Screen
- CustomerHomeScreen
- VisitorHomeScreen
- AccountScreen
- NotificationsScreen
- LoyaltyDashboardScreen
- MyApartmentsScreen

## Roadmap

- [ ] Localize tất cả auth screens
- [ ] Localize tất cả main screens
- [ ] Thêm language selector vào welcome screen
- [ ] Thêm RTL support (nếu cần trong tương lai)
- [ ] Thêm currency formatting (VND/USD)
- [ ] Thêm date/time formatting

## Support

Để thêm ngôn ngữ mới hoặc cập nhật translations, chỉnh sửa file:
`/context/LanguageContext.tsx`

---

**Current Version:** v1.0.0  
**Last Updated:** 2026-01-13  
**Default Language:** 🇻🇳 Tiếng Việt
