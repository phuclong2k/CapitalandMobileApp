# Capital Resident App - Design System

## Overview
This design system follows product and UI engineering best practices to ensure consistency, accessibility, and scalability across the Capital Resident mobile application.

## Core Principles

### 1. **8-Point Spacing System**
All spacing and sizing follows an 8-point grid system for consistency and scalability.

**Spacing Scale:**
- `2` = 8px (0.5rem) - Compact spacing
- `3` = 12px (0.75rem) - Small gaps
- `4` = 16px (1rem) - Default spacing
- `6` = 24px (1.5rem) - Section spacing
- `8` = 32px (2rem) - Large spacing
- `12` = 48px (3rem) - XL spacing

**Component Padding:**
- Small: 12px (`p-3`)
- Medium: 16px (`p-4`)
- Large: 24px (`p-6`)

### 2. **Accessibility (WCAG AA Compliant)**

**Touch Targets:**
- Minimum interactive element size: 44x44px
- Icon buttons: 44x44px
- Primary buttons: min-height 44px
- Input fields: min-height 44px

**Color Contrast:**
- Normal text: 4.5:1 minimum
- Large text: 3:1 minimum
- All color combinations tested for WCAG AA compliance

**Semantic Structure:**
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels for screen readers
- Focus states for keyboard navigation
- Error messages with proper roles

### 3. **Auto-Layout & Responsive Design**
- Uses Flexbox and Grid for layouts
- Avoids absolute positioning
- Mobile-first approach (320px - 428px width)
- Safe area support for iOS/Android notches

---

## Color Palette

### Brand Colors
```
Primary Dark:    #2D3648  (Headers, CTAs, Navigation)
Primary Darker:  #1a202e  (Gradients, Overlays)
```

### Neutral Colors
```
Gray 900:  #111827  (Body text - AAA contrast)
Gray 700:  #374151  (Secondary text - AA contrast)
Gray 600:  #4B5563  (Tertiary text)
Gray 500:  #6B7280  (Placeholders - AA contrast)
Gray 400:  #9CA3AF  (Icons, Dividers)
Gray 300:  #D1D5DB  (Borders)
Gray 200:  #E5E7EB  (Skeleton, Disabled)
Gray 100:  #F3F4F6  (Backgrounds)
Gray 50:   #F9FAFB  (Light backgrounds)
```

### Semantic Colors
```
Success:  #059669  (Green 600 - AA contrast)
Error:    #DC2626  (Red 600 - AA contrast)
Warning:  #F59E0B  (Amber 500 - AA contrast)
Info:     #3B82F6  (Blue 500 - AA contrast)
```

---

## Typography

### Font Sizes (Base: 16px)
```
text-3xl:  32px / 2rem     Heading 1
text-2xl:  24px / 1.5rem   Heading 2
text-xl:   20px / 1.25rem  Heading 3
text-lg:   18px / 1.125rem Heading 4
text-base: 16px / 1rem     Body, Buttons
text-sm:   14px / 0.875rem Small text, Captions
text-xs:   12px / 0.75rem  Labels, Helper text
```

### Font Weights
```
font-normal:    400  (Body text, inputs)
font-medium:    500  (Labels, subheadings)
font-semibold:  600  (Headings, emphasis)
font-bold:      700  (Major headings)
```

### Line Height
```
Default:  1.5  (Optimal readability)
Tight:    1.25 (Headings)
Loose:    1.75 (Long-form content)
```

---

## Components

### Buttons

**Variants:**
- `primary` - Main CTAs (dark background, white text)
- `secondary` - Alternative actions (light gray background)
- `outline` - Tertiary actions (border, transparent background)
- `ghost` - Minimal actions (transparent until hover)
- `danger` - Destructive actions (red background)

**Sizes:**
- `sm` - 36px height (compact areas)
- `md` - 44px height (default, meets accessibility)
- `lg` - 52px height (prominent CTAs)

**States:**
- Default
- Hover (darkens background)
- Active/Pressed (scale 0.98)
- Disabled (gray, cursor-not-allowed)
- Loading (with spinner icon)

**Usage:**
```tsx
<Button variant="primary" size="md" fullWidth>
  Submit
</Button>

<Button variant="outline" disabled>
  Disabled
</Button>

<Button variant="primary">
  <Loader2 className="w-4 h-4 animate-spin" />
  Loading
</Button>
```

---

### Input Fields

**States:**
- Default (gray border)
- Focus (ring, dark border)
- Filled (has value)
- Error (red border, error message)
- Disabled (gray background)
- Read-only (light gray background)

**Properties:**
- Min height: 44px (accessibility)
- Border radius: 12px (rounded-xl)
- Padding: 12px horizontal

**Usage:**
```tsx
<Input
  label="Email Address"
  type="email"
  placeholder="you@example.com"
  required
  error="Please enter a valid email"
/>

<Input
  icon={<Mail className="w-5 h-5" />}
  placeholder="Email"
/>
```

---

### Cards

**Variants:**
- `default` - Subtle shadow, border
- `elevated` - Medium shadow, no border
- `outlined` - Strong border, no shadow

**Padding:**
- `none` - 0px (for custom layouts)
- `sm` - 12px
- `md` - 16px (default)
- `lg` - 24px

**Features:**
- Border radius: 12px
- Interactive cards scale on press
- Keyboard accessible (Enter/Space)

**Usage:**
```tsx
<Card padding="lg">
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

<Card onClick={() => navigate()} variant="elevated">
  Clickable card
</Card>
```

---

### Badges

**Variants:**
- `default` - Gray
- `success` - Green
- `warning` - Amber
- `error` - Red
- `info` - Blue

**Sizes:**
- `sm` - Compact (12px font)
- `md` - Default (14px font)

**Usage:**
```tsx
<Badge variant="success">Active</Badge>
<Badge variant="error" icon={<X />}>Failed</Badge>
```

---

### Alerts

**Types:**
- `info` - General information
- `success` - Successful actions
- `warning` - Important notices
- `error` - Errors and problems

**Variants:**
- `subtle` - Soft background (default)
- `solid` - Solid color background

**Usage:**
```tsx
<Alert type="warning">
  Payment due in 3 days
</Alert>

<Alert type="error" onClose={() => {}}>
  Something went wrong
</Alert>
```

---

### Loading States

**Skeleton Loaders:**
```tsx
<Skeleton width="w-full" height="h-4" />
<Skeleton variant="circular" width="w-12" height="h-12" />
<SkeletonCard />
<SkeletonAvatar size="md" />
```

**Spinner:**
```tsx
<Loader2 className="w-8 h-8 animate-spin text-gray-400" />
```

---

### Empty States

**Sizes:**
- `sm` - Compact (32px padding)
- `md` - Default (48px padding)
- `lg` - Spacious (64px padding)

**Usage:**
```tsx
<EmptyState
  icon={AlertCircle}
  title="No notifications"
  description="You're all caught up!"
  action={<Button>Refresh</Button>}
  size="md"
/>
```

---

## Layout Guidelines

### Container
```tsx
<div className="max-w-lg mx-auto bg-white min-h-screen">
  {/* Content */}
</div>
```

### Screen Padding
```tsx
<div className="px-6 py-6">
  {/* Consistent 24px horizontal padding */}
</div>
```

### Section Spacing
```tsx
<div className="space-y-6">
  {/* 24px vertical spacing between sections */}
</div>
```

### Safe Areas (iOS/Android)
```tsx
<div className="pb-20 safe-area-bottom">
  {/* Accounts for bottom navigation */}
</div>
```

---

## Animation & Transitions

### Duration
- Quick: `duration-150` (150ms) - Hover states
- Default: `duration-200` (200ms) - Most transitions
- Slow: `duration-300` (300ms) - Modals, slides

### Effects
- **Button Press:** `active:scale-[0.98]`
- **Card Hover:** `hover:shadow-lg`
- **Fade In:** `opacity-0 to opacity-100`
- **Slide Up:** Custom animation for modals

---

## Best Practices

### ✅ Do
- Use the 8pt spacing system consistently
- Ensure all interactive elements meet 44px minimum
- Test color contrast with WCAG AA tools
- Provide proper ARIA labels
- Include all UX states (default, hover, active, disabled, loading, error, empty)
- Use semantic HTML elements
- Implement keyboard navigation

### ❌ Don't
- Use arbitrary spacing values
- Make interactive elements smaller than 44px
- Rely on color alone to convey information
- Use absolute positioning unless necessary
- Skip loading or error states
- Forget to test on both iOS and Android

---

## File Structure
```
/components/ui/
  ├── Button.tsx        - All button variants
  ├── Input.tsx         - Form inputs
  ├── Card.tsx          - Card containers
  ├── Badge.tsx         - Status badges
  ├── Alert.tsx         - Alert messages
  ├── Skeleton.tsx      - Loading skeletons
  ├── EmptyState.tsx    - Empty state component
  ├── TopBar.tsx        - Header navigation
  └── BottomNav.tsx     - Bottom navigation

/screens/
  └── DesignSystemScreen.tsx  - Live component showcase
```

---

## Testing Checklist

- [ ] Components work on iOS Safari
- [ ] Components work on Android Chrome
- [ ] Touch targets are >= 44px
- [ ] Color contrast meets WCAG AA
- [ ] Keyboard navigation works
- [ ] Screen readers announce properly
- [ ] All states are implemented
- [ ] Responsive on 320px - 428px width
- [ ] Dark mode support (if needed)
- [ ] RTL support (if needed)

---

## Version
**Design System v1.0.0** - Updated January 2026

For questions or updates, contact the design team.
