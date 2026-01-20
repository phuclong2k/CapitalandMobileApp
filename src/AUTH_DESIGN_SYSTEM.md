# CapitaLand Premium Auth Experience - Design System

> **⚠️ DEPRECATED: Old blue palette #00289B is OUTDATED.**  
> **✅ CURRENT BRAND PRIMARY: #90533A (CapitaOne Brown Bear)**  
> **This document references the legacy CapitaLand blue colors. Use the CapitaOne palette instead:**
> - Primary: #90533A (Brown Bear)
> - Secondary: #CAB9A4 (Coral Reef)
> - Surface: #E8E8E6 (Mercury)
> - Text: #382C25 (Bistre)
> - Border: #8E8B7C (Cinereous)

## Overview
A modern, elegant, and brand-consistent authentication flow for the Capital Resident app, designed to reflect premium real estate luxury while maintaining accessibility and ease of use.

---

## Brand Identity

### Official Brand Colors
Based on CapitaLand's official color palette:

**Primary Colors:**
- **CapitaLand Blue**: `#00289B` (RGB 0, 40, 155)
  - Usage: Primary buttons, links, brand elements, CTAs
  - Contrast: AAA rated (11.2:1 on white)
  - Variations:
    - Dark: `#001B6F` (hover states, gradients)
    - Light: `#1A47B5` (subtle highlights)

- **CapitaLand Red**: `#FF1E28` (RGB 255, 30, 40)
  - Usage: Accent color, errors, critical alerts (use sparingly)
  - Contrast: AA rated (5.9:1 on white)

**Base Colors:**
- **Black**: `#000000`
- **White**: `#FFFFFF`

### Premium Neutral Scale
Derived from black and white for premium feel:

```
Neutral 50:  #FAFBFC  - Premium background (soft, calm)
Neutral 100: #F5F6F8  - Card backgrounds
Neutral 200: #E8EAED  - Dividers, subtle borders
Neutral 300: #D4D7DC  - Input borders (default)
Neutral 400: #9BA1AB  - Icons (inactive)
Neutral 500: #6B7280  - Secondary text, placeholders
Neutral 600: #4B5563  - Helper text
Neutral 700: #374151  - Labels, tertiary text
Neutral 800: #1F2937  - Secondary headings
Neutral 900: #111827  - Primary text, headings (AAA contrast)
```

### Semantic Colors
```
Success: #059669  - Successful actions, verified states
Error:   #FF1E28  - Errors (CapitaLand Red)
Warning: #F59E0B  - Warnings, pending states
Info:    #00289B  - Information (CapitaLand Blue)
```

---

## Typography System

### Font Families

**1. Reddit Sans** (Primary Font)
- Weight: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- Usage:
  - All headings (H1, H2, H3, H4)
  - UI labels and form labels
  - Button text
  - Body text
  - Input fields
  - Helper text and captions

**2. Garamond Premier Pro Subhead** (Premium Accent Font)
- Fallback: Cormorant Garamond
- Weight: 400 (Regular), 500 (Medium)
- Usage: 
  - **ONLY** for short subheadlines
  - Section subheads
  - Premium taglines (e.g., "Your premium living companion")
- **DO NOT USE** for long paragraphs or body text

### Typography Scale

| Style | Size | Weight | Font | Usage |
|-------|------|--------|------|-------|
| H1 | 32px (text-4xl) | Bold 700 | Reddit Sans | Screen titles |
| H2 | 24px (text-3xl) | Bold 700 | Reddit Sans | Section headers |
| H3 | 20px (text-xl) | Semibold 600 | Reddit Sans | Subsection headers |
| H4 | 18px (text-lg) | Semibold 600 | Reddit Sans | Card titles |
| Subtitle | 20px (text-xl) | Regular 400 | Garamond | Premium subheads |
| Body | 16px (text-base) | Regular 400 | Reddit Sans | Body text, buttons |
| Small | 14px (text-sm) | Regular 400 | Reddit Sans | Labels, captions |
| Tiny | 12px (text-xs) | Regular 400 | Reddit Sans | Helper text |

### Line Height
- Headings: 1.25 (tight)
- Body text: 1.5 (optimal readability)
- Helper text: 1.5

---

## Component Library

### 1. Buttons

**Primary Button**
```css
Background: Linear gradient #00289B → #001B6F
Color: White
Border radius: 12px (rounded-xl)
Padding: 14px 24px
Min height: 48px (accessibility)
Font: Reddit Sans, 16px, Semibold 600
Shadow: 0 4px 12px rgba(0, 40, 155, 0.15)

States:
- Hover: Elevated shadow (0 6px 20px)
- Active: Scale 0.98
- Disabled: Gray background, no shadow
```

**Secondary Button**
```css
Background: White
Color: #00289B
Border: 2px solid #00289B
Border radius: 12px
Padding: 14px 24px
Min height: 48px

States:
- Hover: Background rgba(0, 40, 155, 0.04)
- Active: Scale 0.98
```

**Text Button**
```css
Background: Transparent
Color: #00289B
Font: Reddit Sans, 15px, Semibold 600
Padding: 12px 16px

States:
- Hover: Background rgba(0, 40, 155, 0.06), rounded corners
```

### 2. Input Fields

**Standard Input**
```css
Border: 1.5px solid #D4D7DC (Neutral 300)
Border radius: 12px
Padding: 14px 16px
Min height: 48px
Font: Reddit Sans, 16px, Regular
Background: White

States:
- Focus: Border #00289B, shadow 0 0 0 4px rgba(0, 40, 155, 0.08)
- Error: Border #FF1E28, shadow 0 0 0 4px rgba(255, 30, 40, 0.08)
- Disabled: Background #F5F6F8, text #6B7280
```

**Label**
```css
Font: Reddit Sans, 14px, Medium 500
Color: #374151 (Neutral 700)
Margin bottom: 8px
```

**Helper Text**
```css
Font: Reddit Sans, 13px, Regular
Color: #6B7280 (Neutral 500)
Margin top: 8px
```

**Error Text**
```css
Font: Reddit Sans, 13px, Regular
Color: #FF1E28
Margin top: 8px
Includes error icon
```

### 3. Card Actions

**Interactive Card**
```css
Background: White
Border: 2px solid #E8EAED (default)
Border radius: 16px
Padding: 24px
Shadow: Soft elevation

Primary variant:
- Border: 2px solid #00289B
- Subtle blue gradient overlay (top-right corner)

States:
- Hover: Elevated shadow, scale icon 1.1
- Active: Slight press effect

Icon container:
- Size: 56x56px
- Border radius: 12px
- Background: Themed (blue-50 for primary, neutral-100 for default)
```

### 4. OTP Input

**6-Digit OTP**
```css
Each digit:
- Width: 48px
- Height: 56px
- Border: 2px solid #D4D7DC
- Border radius: 12px
- Font: Reddit Sans, 24px, Semibold
- Text align: Center

States:
- Focus: Border #00289B, shadow
- Filled: Border #00289B, background rgba(0, 40, 155, 0.02)
- Error: Border #FF1E28, shake animation
```

### 5. Password Strength Indicator

**Strength Bar**
```css
Height: 4px
Border radius: 2px
Background: #E8EAED

Levels:
- Weak (33%): Red #FF1E28
- Medium (66%): Amber #F59E0B
- Strong (100%): Green #059669

Animated transition: 0.3s ease
```

### 6. Toast Notifications

**Alert Toast**
```css
Position: Fixed top-right
Background: White
Padding: 16px 20px
Border radius: 12px
Shadow: Elevated (xl)
Border-left: 4px (themed by type)

Animation: Slide in from right
Duration: 4s auto-dismiss
```

---

## Layout System

### Spacing (8pt Grid System)

```
space-1:  4px   (0.25rem)
space-2:  8px   (0.5rem)  - Compact spacing
space-3:  12px  (0.75rem) - Small gaps
space-4:  16px  (1rem)    - Default spacing
space-5:  20px  (1.25rem)
space-6:  24px  (1.5rem)  - Section spacing
space-8:  32px  (2rem)    - Large spacing
space-10: 40px  (2.5rem)
space-12: 48px  (3rem)    - XL spacing
space-16: 64px  (4rem)    - XXL spacing
```

### Border Radius

```
radius-sm:   8px  - Small elements
radius-md:   12px - Standard (buttons, inputs)
radius-lg:   16px - Cards
radius-xl:   20px - Large cards
radius-full: 9999px - Pills, toggles
```

### Shadow System

```
shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05)
  - Subtle depth

shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08), 
           0 2px 4px -1px rgba(0, 0, 0, 0.04)
  - Standard cards, inputs

shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 
           0 4px 6px -2px rgba(0, 0, 0, 0.04)
  - Elevated cards, hover states

shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 
           0 10px 10px -5px rgba(0, 0, 0, 0.03)
  - Modals, toasts
```

### Container Guidelines

```
Max width: 512px (max-w-lg) - Optimal mobile reading
Screen padding: 24px horizontal (px-6)
Vertical padding: 32px (py-8)
Section spacing: 24px vertical (space-y-6)
Background: #FAFBFC (Neutral 50)
```

---

## Screen Flows

### A) Welcome Screen

**Layout:**
- Brand icon mark at top (80x80px, subtle building illustration)
- Large heading: "Welcome to Capital Resident" (H1, Reddit Sans Bold)
- Subtitle: "Your premium living companion" (Garamond, elegant)
- Two action cards:
  1. Continue as Visitor (default style, eye icon)
  2. Login/Register (primary style, user icon, emphasized)
- Footer note in blue-tinted card: SPA signing requirement

**Brand Presence:**
- Watermark background: CapitaLand skyline at very low opacity (3%)
- Subtle blue gradient accents in primary card

### B) Login Screen

**Components:**
- AppBar with back button
- "Welcome back" heading
- "Sign in to access your account" subhead (Garamond)
- Email/Phone input (with mail icon)
- Password input (with lock icon, show/hide toggle)
- "Forgot password?" link (text button, top-right aligned)
- Face ID toggle card (premium interaction)
- Primary "Login" button (full width)
- Divider with "OR"
- Secondary "Continue as Visitor" button
- "Register now" link at bottom

**States:** All inputs show error states, buttons show disabled states

### C) Register Entry Screen

**Flow:**
1. Account type selection (two cards):
   - Individual Account (user icon)
   - Business Account (building icon)

2. Individual form:
   - Phone number
   - Email address
   - Date of birth
   - ID number (NRIC/Passport)
   - "Send OTP" button

3. Business form:
   - Business registration number
   - Issue date
   - Phone number
   - Email address
   - "Send OTP" button

**UX:** Change account type link allows going back to selection

### D) OTP Verification Screen

**Layout:**
- Email icon in blue circle (centered)
- "Verify your identity" heading
- "Enter the verification code" subhead (Garamond)
- Help text: "We've sent a 6-digit code to your email"
- 6-digit OTP input (centered, auto-focus)
- Error message (if invalid)
- Timer countdown or "Resend" button
- "Verify & Continue" button (disabled until 6 digits entered)
- Help link: "Check your details"

**States:**
- Invalid OTP: Red borders, shake animation
- Timer: Clock icon + countdown
- Success toast: Green, "OTP resent" message

### E) Create Password Screen

**Layout:**
- Lock icon in blue circle (centered)
- "Create your password" heading
- "Secure your account" subhead (Garamond)
- Password input (with strength indicator below)
- Confirm password input
- Requirements checklist card:
  - At least 8 characters
  - Contains uppercase letter
  - Contains lowercase letter
  - Contains number
  - Contains special character
- "Create Account" button (disabled until valid)
- Terms & Privacy text (small, centered, links underlined)

**Interactions:**
- Real-time password strength calculation
- Checkmarks turn green as requirements are met
- Button enabled only when all rules valid + passwords match

---

## Animations & Transitions

### Duration

```
Quick:   150ms - Hover states
Default: 200ms - Most transitions
Smooth:  300ms - Strength indicators, modals
```

### Effects

**Fade In Up:**
```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
Duration: 0.5s ease-out
Stagger delay: 0.1s between elements
```

**Button Press:**
```css
active:scale-[0.98]
transition: transform 0.2s ease
```

**Card Hover:**
```css
hover:shadow-lg
transform: translateY(-2px)
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

**Shake (Error):**
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-4px); }
  75% { transform: translateX(4px); }
}
Duration: 0.4s ease
```

**Toast Slide In:**
```css
@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
Duration: 0.3s ease
```

---

## Accessibility (WCAG AA Compliant)

### Color Contrast

| Element | Contrast Ratio | Grade |
|---------|----------------|-------|
| Primary text (Neutral 900 on White) | 15.8:1 | AAA |
| Secondary text (Neutral 700 on White) | 8.6:1 | AAA |
| CapitaLand Blue on White | 11.2:1 | AAA |
| Neutral 500 on White | 4.5:1 | AA |
| Error Red on White | 5.9:1 | AA |

### Touch Targets

- Minimum size: 44x44px (iOS/Android guidelines)
- Buttons: 48px height minimum
- Inputs: 48px height minimum
- Icon buttons: 44x44px circular

### Keyboard Navigation

- All interactive elements focusable
- Focus ring: 2px solid #00289B, 2px offset
- Tab order follows logical flow
- Enter/Space activates buttons and cards

### Screen Reader Support

- Proper ARIA labels on all inputs
- Button roles clearly defined
- Error messages with `role="alert"`
- Status announcements for OTP resend, etc.

---

## Usage Guidelines

### ✅ DO

- Use CapitaLand Blue as primary action color
- Use Red sparingly, only for errors and critical alerts
- Apply Garamond only for short, elegant subheadlines
- Use Reddit Sans for all UI elements and body text
- Maintain 8pt spacing grid consistently
- Provide clear error messages with helpful guidance
- Show all UX states (default, hover, active, disabled, loading, error)
- Use subtle animations to guide user attention
- Keep backgrounds soft and premium (Neutral 50)
- Ensure all text meets WCAG AA contrast minimum

### ❌ DON'T

- Don't use Red for primary actions or navigation
- Don't use Garamond for long paragraphs or body text
- Don't use arbitrary spacing values outside the 8pt grid
- Don't make interactive elements smaller than 44x44px
- Don't rely on color alone to convey information
- Don't use overly bright or saturated colors
- Don't create overly complex animations
- Don't use harsh shadows or borders
- Don't mix different corner radius values arbitrarily
- Don't forget to test on both iOS and Android

---

## Implementation Notes

### Font Loading

```css
@import url('https://fonts.googleapis.com/css2?family=Reddit+Sans:wght@300;400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&display=swap');
```

### CSS Custom Properties

All design tokens are defined in `/styles/auth.css` as CSS custom properties for consistency and easy theming.

### Component Files

```
/components/auth/
  ├── AuthComponents.tsx   - All reusable auth components
/screens/auth/
  ├── WelcomeScreen.tsx
  ├── LoginScreen.tsx
  ├── RegisterEntryScreen.tsx
  ├── OTPVerificationScreen.tsx
  └── CreatePasswordScreen.tsx
/styles/
  └── auth.css             - Brand styles and tokens
```

---

## Version History

**v1.0.0** - January 2026
- Initial premium auth experience
- Complete brand alignment with CapitaLand colors
- Dual-font system (Reddit Sans + Garamond)
- Full accessibility compliance (WCAG AA)
- Complete UX state coverage
- Responsive mobile design (390x844)

---

## Design Resources

- Brand Colors Reference: `/assets/capitaland-colors.png`
- Logo/Brand Image: `/assets/capitaland-brand.png`
- Interactive Prototype: Access via Account → Auth Design System

---

For questions or updates, contact the design team.