# UI Refresh - Modern Card-Based Visual Language

> **⚠️ DEPRECATED: Old blue palette #00289B is OUTDATED.**  
> **✅ CURRENT BRAND PRIMARY: #90533A (CapitaOne Brown Bear)**  
> **This document references the legacy CapitaLand blue colors. Use the CapitaOne palette instead:**
> - Primary: #90533A (Brown Bear)
> - Secondary: #CAB9A4 (Coral Reef)
> - Surface: #E8E8E6 (Mercury)
> - Text: #382C25 (Bistre)
> - Border: #8E8B7C (Cinereous)

## Overview
Comprehensive UI refresh across the Capital Resident app, applying modern card-based visual language inspired by the reference dashboard design while maintaining CapitaLand branding.

## Design Philosophy

### Visual Language
- **Modern Card System**: Airy spacing, soft shadows, rounded corners (16-24px)
- **Dashboard Approach**: Balance cards, metric displays, quick action tiles
- **Subtle Depth**: Layered surfaces with gentle elevation
- **Clean Hierarchy**: Strong visual distinction between primary and secondary content

### Brand Consistency
- **Primary Color**: #00289B (CapitaLand Blue) - icons, links, active states, progress bars
- **Accent Red**: #FF1E28 - errors and warnings only
- **Logo**: ASSET_LOGO_COLOR - full color, no filters, 100% opacity
- **Typography**: 
  - Reddit Sans for all UI elements
  - Garamond Premier Pro for premium subheads only

## Key Updates

### 1. Customer Home Screen (Dashboard Style)

#### Header Section
- Clean greeting area with user name
- Notification bell icon (top right) with unread badge
- White background, spacious padding

#### Total Asset Value Card
- Large prominent display of total apartment value
- Eye icon to show/hide amounts (privacy toggle)
- Unit selector chip (e.g., "2 units" dropdown)
- Subtle gradient background: from-gray-50 to-white
- Border: border-gray-100

#### Payment Progress Card
- Two-metric display: Paid vs Outstanding
- Colored dots (green for paid, amber for outstanding)
- Progress bar with #00289B fill
- Percentage display

#### Quick Action Tiles
- 4 tiles in grid: Projects, Book Visit, News, Brochures
- Icon size: 56x56px container, 28x28px icon
- Background: gradient from-[#00289B]/10 to-[#00289B]/5
- Rounded corners: rounded-2xl
- Hover: shadow-md
- Active: scale-95
- Icons in #00289B

### 2. Auth Screens (Hero + Bottom Sheet Pattern)

#### Hero Section
- Gradient background: from-[#00289B] via-[#0039C7] to-[#00289B]
- Subtle radial gradient overlay for depth
- Full-color CapitaLand logo (white filtered for visibility)
- Tagline in Garamond Premier Pro
- Back button in white/10 with rounded corners

#### Bottom Sheet
- White background with rounded-t-3xl
- Negative margin (-mt-6) to overlap hero
- Shadow-lg for elevation
- Forms and CTAs inside the sheet
- Clean, spacious layout

#### Updated Screens
- WelcomeV2Screen
- LoginV2Screen
- RegisterEntryV2Screen
- (Pattern applied consistently)

### 3. Projects & Booking Screens

#### Projects List
- Gradient background: from-gray-50 to-white
- Enhanced cards with:
  - Image gradient overlay (from-black/20 for depth)
  - Hover shadow effect (shadow-lg)
  - #00289B for price and CTA text
  - Increased padding (p-5)

#### Showroom Booking
- Centered header with tagline
- Selection cards with:
  - Border transition on select (border-[#00289B])
  - Background tint on select (bg-[#00289B]/5)
  - Checkmark in filled circle (bg-[#00289B])
  - Gradient icon backgrounds
- Modern input styling:
  - Rounded-2xl corners
  - border-2 border-gray-200
  - Focus: border-[#00289B]
- Time slot grid with primary blue active state

### 4. Brochures Screen (New)
- List of downloadable resources
- Card-based layout
- Download buttons with #00289B
- Category badges
- File size info

## Component Specifications

### Cards
```
- Border radius: 16-20px (rounded-xl to rounded-2xl)
- Padding: 16-20px (p-4 to p-5)
- Shadow: subtle but visible
- Background: white or subtle gradient
- Border: optional border-gray-100 for definition
```

### Icon Tiles
```
- Container: 56x56px (w-14 h-14)
- Icon: 28x28px (w-7 h-7)
- Background: gradient from-[#00289B]/10 to-[#00289B]/5
- Border radius: rounded-2xl
- Icon color: #00289B
- Hover: shadow-md
- Active: scale-95
```

### Buttons
```
Primary:
- Background: #00289B
- Text: white
- Rounded: rounded-xl
- Padding: px-6 py-3

Secondary:
- Border: 2px solid #00289B
- Text: #00289B
- Background: transparent/white
```

### Progress Bars
```
- Height: h-2
- Background: bg-gray-100
- Fill: bg-[#00289B]
- Corners: rounded-full
- Smooth transitions
```

### Selection States
```
Selected:
- Border: border-2 border-[#00289B]
- Background: bg-[#00289B]/5
- Check icon in filled circle

Default:
- Border: border-2 border-transparent
- Hover: border-gray-200
```

### Inputs
```
- Border: border-2 border-gray-200
- Radius: rounded-2xl
- Padding: px-4 py-3
- Icon: left-4 position
- Focus: border-[#00289B]
- Transition: transition-colors
```

## Spacing System
- Based on 8pt grid
- Gaps: 12-16px between elements (gap-3 to gap-4)
- Section spacing: 24px (space-y-6)
- Padding: 20-24px (px-5 to px-6)

## Color Usage

### CapitaLand Blue (#00289B)
- Primary buttons
- Icon tiles
- Links and CTAs
- Progress bars
- Active/selected states
- Input focus borders

### Neutrals
- Gray-900: Primary text
- Gray-600: Secondary text
- Gray-400: Tertiary/icons
- Gray-200: Borders
- Gray-100: Dividers
- Gray-50: Light backgrounds

### Accent Red (#FF1E28)
- Error messages only
- Destructive actions
- Alert badges

### Status Colors
- Green (500): Success, paid amounts
- Amber (500): Warnings, outstanding amounts
- Blue (600): Info states

## Typography Scale
```
Headings:
- 3xl (30px): Page titles
- 2xl (24px): Section headers
- xl (20px): Card titles
- lg (18px): Subsections

Body:
- base (16px): Body text
- sm (14px): Secondary text
- xs (12px): Captions, labels
```

## Accessibility
- WCAG AA contrast maintained
- Clear focus states
- Readable text sizes (minimum 14px for body)
- Touch targets minimum 44x44px
- Semantic HTML structure

## Files Updated
1. `/screens/CustomerHomeScreen.tsx` - Dashboard redesign
2. `/screens/auth-v2/WelcomeV2Screen.tsx` - Hero + bottom sheet
3. `/screens/auth-v2/LoginV2Screen.tsx` - Hero + bottom sheet
4. `/screens/auth-v2/RegisterEntryV2Screen.tsx` - Logo import
5. `/screens/ProjectsListScreen.tsx` - Enhanced cards
6. `/screens/ShowroomBookingScreen.tsx` - Modern selection UI
7. `/screens/BrochuresScreen.tsx` - New screen
8. `/screens/UIRefreshDesignSystemScreen.tsx` - Design system showcase
9. `/screens/AccountScreen.tsx` - Added link to UI refresh design system
10. `/App.tsx` - Added new routes

## Testing Checklist
- [ ] CustomerHome displays Total Asset Value with toggle
- [ ] Payment Progress shows correct metrics and percentage
- [ ] Quick action tiles navigate correctly
- [ ] Auth screens display logo correctly (white filtered in hero)
- [ ] Bottom sheet overlaps hero correctly (-mt-6)
- [ ] Projects list cards have hover effects
- [ ] Showroom booking selection states work
- [ ] All colors match brand (#00289B, #FF1E28)
- [ ] Typography uses correct fonts (Reddit Sans, Garamond)
- [ ] Spacing is consistent (8pt grid)
- [ ] Touch targets are adequate
- [ ] BottomNav is fixed and visible across screens

## Design Assets
- **Logo**: `figma:asset/a45631757f84c0457d450140c170de7dcb2d83cf.png`
- **Reference Image**: Modern dashboard with balance cards and quick actions

## Next Steps for Full Completion
To fully complete the UI refresh across all screens:

1. **Apply to remaining auth screens**:
   - VisitorPhoneV2Screen
   - VisitorOTPV2Screen
   - RegisterOTPV2Screen
   - CreatePasswordV2Screen

2. **Update secondary screens**:
   - NewsEventsListScreen
   - NewsEventDetailScreen
   - MyApartmentsScreen
   - ApartmentDetailScreen
   - LoyaltyDashboardScreen
   - NotificationsScreen

3. **Create reusable components**:
   - DashboardCard (with show/hide toggle)
   - MetricDisplay (with colored dot)
   - SelectionCard (with check state)
   - IconTile (reusable quick action)

4. **Additional enhancements**:
   - Skeleton loading states
   - Empty states
   - Error states
   - Success confirmations

## Conclusion
The UI refresh successfully applies a modern, card-based visual language throughout the app while maintaining CapitaLand's brand identity. The dashboard-style home screen provides clear financial overview, quick actions are easily accessible, and the hero + bottom sheet pattern in auth screens creates a premium, cohesive experience.