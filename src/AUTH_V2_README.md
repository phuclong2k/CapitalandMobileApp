# Auth v2 (Asana-inspired) - Quick Start Guide

## 🎯 Overview

A brand new, modern mobile authentication UI set for the Capital Resident app, inspired by Asana's clean design patterns. Features top hero sections with bottom rounded sheets, fully accessible components, and the complete CapitaLand brand identity.

## ✨ What's New

### Complete Screen Set (7 screens)
1. **Welcome Screen** - Choose visitor or customer path
2. **Visitor Phone Entry** - Phone number collection  
3. **Visitor OTP** - 6-digit verification
4. **Customer Login** - Email/password + biometric
5. **Register Entry** - Individual/Business forms
6. **Register OTP** - Email verification
7. **Create Password** - Secure password setup

### Reusable Components
- `AuthInput` - Smart input with error states, icons, password toggle
- `AuthButton` - Primary/secondary/ghost variants with loading
- `OTPInput` - 6-digit input with auto-focus and paste
- `ActionCard` - Large tappable navigation cards
- `SegmentedControl` - iOS-style option selector
- `PasswordStrength` - Real-time validation indicator
- `HeroSection` - Brand hero with gradient background
- `BottomSheet` - Rounded form container

## 🚀 Quick Start

### View the Showcase
The app now opens to a showcase screen demonstrating all 7 new auth screens.

**Navigate to:**
```
Splash Screen (2s) → Auth v2 Showcase
```

From the showcase, tap any screen card to explore it.

### Test the Complete Flow

#### Visitor Path:
```
Welcome → Enter Phone (+84...) → OTP (123456) → Visitor Home
```

#### Customer Registration:
```
Welcome → Register → Choose Individual/Business → Fill Form → 
OTP (123456) → Create Password → Customer Home
```

#### Customer Login:
```
Welcome → Login → Enter Credentials → Customer Home
```

## 🎨 Design Highlights

### Brand Identity
- **Colors:** CapitaLand Blue #00289B, Red #FF1E28 (errors only)
- **Fonts:** Reddit Sans (UI), Garamond Premier Pro (premium subheads)
- **Logo:** Full-color ASSET_LOGO_COLOR (no filters)
- **Background:** ASSET_BRAND_BG_SKYLINE in hero sections

### Modern Patterns
- **Hero + Sheet Layout:** Asana-inspired top/bottom split
- **8pt Grid:** Consistent spacing throughout
- **No Absolute Positioning:** Flexbox and auto-layout only
- **Strong CTAs:** Primary actions use filled blue buttons with shadows

### Accessibility
- **Tap Targets:** 56px height (exceeds 44px min)
- **Contrast:** WCAG AA compliant
- **Focus States:** Blue rings and border highlights
- **Screen Readers:** Semantic HTML and labels

## 📱 Component Usage Examples

### AuthInput
```tsx
<AuthInput
  label="Email Address"
  type="email"
  placeholder="your.email@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  error={errors.email}
  icon={<Mail className="w-5 h-5" />}
/>
```

### AuthButton
```tsx
<AuthButton
  onClick={handleSubmit}
  loading={loading}
  disabled={!isValid}
>
  Continue
</AuthButton>
```

### OTPInput
```tsx
<OTPInput
  value={otp}
  onChange={setOtp}
  error={!!error}
/>
```

### ActionCard
```tsx
<ActionCard
  title="Login / Register"
  subtitle="For SPA customers – Access your contracts"
  icon={<UserCircle className="w-7 h-7" />}
  onClick={() => navigate('login')}
  variant="primary"
/>
```

## 🗂️ File Structure

```
/components/auth-v2/
  AuthV2Components.tsx          # All reusable components

/screens/auth-v2/
  WelcomeV2Screen.tsx           # Welcome/choose mode
  VisitorPhoneV2Screen.tsx      # Visitor phone entry
  VisitorOTPV2Screen.tsx        # Visitor OTP verification
  LoginV2Screen.tsx             # Customer login
  RegisterEntryV2Screen.tsx     # Customer registration
  RegisterOTPV2Screen.tsx       # Register OTP
  CreatePasswordV2Screen.tsx    # Password creation

/screens/
  AuthV2ShowcaseScreen.tsx      # Demo/navigation hub

/AUTH_V2_DESIGN_SYSTEM.md       # Complete documentation
```

## 🎯 Navigation Routes

Add these routes to navigate programmatically:

```tsx
setCurrentScreen('auth-v2-showcase')         // Showcase hub
setCurrentScreen('auth-v2-welcome')          // Start of flow
setCurrentScreen('auth-v2-visitor-phone')    // Visitor entry
setCurrentScreen('auth-v2-visitor-otp')      // Visitor OTP
setCurrentScreen('auth-v2-login')            // Customer login
setCurrentScreen('auth-v2-register-entry')   // Registration
setCurrentScreen('auth-v2-register-otp')     // Register OTP
setCurrentScreen('auth-v2-create-password')  // Password setup
```

## ✅ Testing Tips

### Mock Credentials
- **OTP Code:** Use `123456` for all OTP verifications
- **Phone:** Any 10-digit number starting with 0 (e.g., `0912345678`)
- **Login:** Any email/password combination works (mock auth)

### Feature Coverage
- ✓ Form validation with error messages
- ✓ Loading states on all buttons
- ✓ Timer countdowns on OTP screens
- ✓ Password strength indicator
- ✓ Auto-focus and paste support for OTP
- ✓ Segmented control for account types
- ✓ Privacy and security notes
- ✓ Complete navigation flow

## 📚 Documentation

For complete design system documentation including color tokens, spacing system, accessibility guidelines, and component API reference, see:

**[AUTH_V2_DESIGN_SYSTEM.md](./AUTH_V2_DESIGN_SYSTEM.md)**

## 🔄 Migration from Old Auth

The new Auth v2 screens do NOT replace the old auth screens. They coexist:

- **Old screens:** `login`, `register`, `welcome`, etc.
- **New screens:** `auth-v2-login`, `auth-v2-register-entry`, `auth-v2-welcome`, etc.

To make Auth v2 the default, update `SplashScreen.tsx` to navigate to `auth-v2-welcome` instead of `welcome`.

## 💡 Key Improvements Over v1

1. **Modern Layout:** Hero + bottom sheet pattern (vs. full-screen forms)
2. **Better Hierarchy:** Stronger visual emphasis on primary actions
3. **Enhanced UX:** Auto-focus, paste support, real-time validation
4. **Accessibility:** Exceeds WCAG AA standards throughout
5. **Reusability:** All components designed for maximum reuse
6. **Consistency:** 8pt grid and design tokens enforced
7. **Brand Presence:** Stronger CapitaLand Blue throughout
8. **Premium Feel:** Garamond accents, refined spacing, shadows

## 🎨 Visual Differences

### Old Auth
- Standard form layouts
- Less prominent CTAs
- Simpler input styling
- Basic validation feedback

### New Auth v2
- Hero + sheet layout (Asana-style)
- Large, shadowed blue CTAs
- Rounded inputs with focus rings
- Rich validation with checklists
- Password strength indicators
- Privacy/security notes
- Premium typography mix

## 🚧 Future Enhancements

See the "Future Enhancements" section in `AUTH_V2_DESIGN_SYSTEM.md` for planned features including:
- Forgot password flow
- Real biometric auth
- Social login
- Multi-language support
- Offline mode

---

**Ready to use!** Start from `auth-v2-showcase` to explore all screens, or jump directly to `auth-v2-welcome` to begin the authentication flow.
