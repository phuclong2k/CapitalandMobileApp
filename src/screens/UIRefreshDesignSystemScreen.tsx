import React, { useState } from 'react';
import { ArrowLeft, Building2, Calendar, Eye, FileText, Newspaper, Check, ChevronDown } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function UIRefreshDesignSystemScreen() {
  const { setCurrentScreen } = useApp();
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('customer-home')}
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">UI Refresh Design System</h1>
            <p className="text-xs text-gray-600">Modern Card-Based Visual Language</p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Brand Identity */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Brand Identity</h2>
          
          {/* Logo */}
          <Card padding="lg" className="mb-4">
            <div className="text-center">
              <img
                src={capitaOneLogo}
                alt="CapitaLand Logo"
                className="h-16 w-auto object-contain mx-auto mb-3"
              />
              <p className="text-sm text-gray-600">ASSET_LOGO_COLOR</p>
              <p className="text-xs text-gray-500">Full color, no filters, 100% opacity</p>
            </div>
          </Card>

          {/* Colors */}
          <Card padding="lg">
            <h3 className="font-semibold text-gray-900 mb-4">Brand Colors</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="w-full h-16 bg-[#00289B] rounded-xl mb-2"></div>
                <p className="text-sm font-medium text-gray-900">#00289B</p>
                <p className="text-xs text-gray-500">Primary Blue</p>
              </div>
              <div>
                <div className="w-full h-16 bg-[#FF1E28] rounded-xl mb-2"></div>
                <p className="text-sm font-medium text-gray-900">#FF1E28</p>
                <p className="text-xs text-gray-500">Accent Red (Errors)</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Typography</h2>
          <Card padding="lg">
            <div className="space-y-4">
              <div>
                <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: 'Reddit Sans, system-ui, sans-serif' }}>
                  Reddit Sans - Headings & UI
                </p>
                <p className="text-sm text-gray-600">Used for all UI elements, buttons, labels</p>
              </div>
              <div>
                <p 
                  className="text-xl text-gray-900" 
                  style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
                >
                  Garamond Premier Pro Subhead
                </p>
                <p className="text-sm text-gray-600">Premium subheads and taglines only</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Dashboard Cards */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Dashboard Cards</h2>
          
          {/* Balance Card Example */}
          <Card padding="none" className="bg-gradient-to-br from-gray-50 to-white border border-gray-100 mb-4">
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-gray-600">Your Total Asset</p>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-700">
                    2 units
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-1">
                {showBalance ? '₫5,200,000,000' : '••••••••'}
              </h2>
            </div>
          </Card>

          {/* Metrics Card Example */}
          <Card padding="none" className="bg-white mb-4">
            <div className="p-5">
              <div className="flex items-center justify-between gap-6 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-green-500" />
                    <p className="text-xs text-gray-600">Paid</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">₫3,120M</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <p className="text-xs text-gray-600">Outstanding</p>
                  </div>
                  <p className="text-lg font-bold text-gray-900">₫2,080M</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <span>Progress</span>
                  <span className="font-medium">60.0%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#00289B] rounded-full"
                    style={{ width: '60%' }}
                  />
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Quick Action Tiles */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Action Tiles</h2>
          <Card padding="lg">
            <div className="grid grid-cols-4 gap-4">
              <button className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all">
                  <Building2 className="w-7 h-7 text-[#00289B]" />
                </div>
                <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                  Projects
                </span>
              </button>

              <button className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all">
                  <Calendar className="w-7 h-7 text-[#00289B]" />
                </div>
                <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                  Book Visit
                </span>
              </button>

              <button className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all">
                  <Newspaper className="w-7 h-7 text-[#00289B]" />
                </div>
                <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                  News
                </span>
              </button>

              <button className="flex flex-col items-center group">
                <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all">
                  <FileText className="w-7 h-7 text-[#00289B]" />
                </div>
                <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                  Brochures
                </span>
              </button>
            </div>
          </Card>
          <p className="text-sm text-gray-600 mt-3">
            Icon tiles: 56x56px container, 28x28px icon, gradient background from-[#00289B]/10 to-[#00289B]/5, rounded-2xl
          </p>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Buttons</h2>
          <Card padding="lg">
            <div className="space-y-3">
              <Button fullWidth>Primary Button</Button>
              <Button fullWidth variant="secondary">Secondary Button</Button>
              <Button fullWidth variant="ghost">Ghost Button</Button>
            </div>
          </Card>
        </section>

        {/* Selection States */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Selection States</h2>
          <Card padding="lg">
            <div className="space-y-3">
              <div className="p-4 border-2 border-[#00289B] bg-[#00289B]/5 rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900">Selected State</span>
                  <div className="w-6 h-6 bg-[#00289B] rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
              <div className="p-4 border-2 border-transparent bg-white rounded-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Default State</span>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Spacing System */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Spacing System</h2>
          <Card padding="lg">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00289B]"></div>
                <span className="text-sm text-gray-600">8pt Grid System</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00289B]"></div>
                <span className="text-sm text-gray-600">Padding: 16-20px (md-lg)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00289B]"></div>
                <span className="text-sm text-gray-600">Border Radius: 16-24px</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-[#00289B]"></div>
                <span className="text-sm text-gray-600">Gaps: 12-16px between elements</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Auth Pattern */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Auth Screens Pattern</h2>
          <Card padding="lg">
            <div className="space-y-3">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Hero Section</h3>
                <div className="h-32 bg-gradient-to-br from-[#00289B] via-[#0039C7] to-[#00289B] rounded-2xl p-4 flex items-center justify-center">
                  <img
                    src={capitaOneLogo}
                    alt="CapitaOne Logo"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <p className="text-xs text-gray-600 mt-2">Gradient background with white logo, subtle pattern overlay</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Bottom Sheet</h3>
                <div className="bg-white rounded-t-3xl shadow-lg p-4">
                  <p className="text-sm text-gray-600">Form content area with rounded top corners, -mt-6 to overlap hero</p>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Design Principles */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Design Principles</h2>
          <Card padding="lg">
            <div className="space-y-3">
              <div className="flex gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Airy Spacing</p>
                  <p className="text-sm text-gray-600">Generous whitespace, breathing room between elements</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Soft Shadows</p>
                  <p className="text-sm text-gray-600">Subtle elevation to create depth without being heavy</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Rounded Corners</p>
                  <p className="text-sm text-gray-600">16-24px radius for modern, friendly feel</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">Clear Hierarchy</p>
                  <p className="text-sm text-gray-600">Strong visual distinction between primary and secondary content</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-gray-900">CapitaLand Blue Throughout</p>
                  <p className="text-sm text-gray-600">#00289B as primary accent for icons, links, active states</p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}