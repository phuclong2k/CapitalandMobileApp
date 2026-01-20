import React, { useState } from 'react';
import { ArrowLeft, Palette, Type, Square, Layout, UserCircle, Eye } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AuthButton, AuthInput, ActionCard, OTPInput, PasswordStrength } from '../components/auth-v2/AuthV2Components';
import capitalandBrandColors from 'figma:asset/190a70f3522727f90dcbc9d1ce6c721c0dd2ba5a.png';
import '../styles/auth.css';

export function AuthDesignSystemScreen() {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'components' | 'layout'>('colors');
  const [demoPassword, setDemoPassword] = useState('');
  const [demoOTP, setDemoOTP] = useState('');

  return (
    <div className="min-h-screen auth-container">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('design-system')}
            className="w-11 h-11 -ml-2 flex items-center justify-center hover:bg-neutral-100 active:bg-neutral-200 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold font-['Reddit_Sans']">Auth Design System</h1>
            <p className="text-sm text-neutral-600 font-['Reddit_Sans']">CapitaLand Premium Brand</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* Tab Navigation */}
        <div className="grid grid-cols-4 gap-2 bg-neutral-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('colors')}
            className={`py-2.5 px-2 rounded-lg font-medium transition-all flex flex-col items-center gap-1 ${
              activeTab === 'colors'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Palette className="w-4 h-4" />
            <span className="text-xs font-['Reddit_Sans']">Colors</span>
          </button>
          <button
            onClick={() => setActiveTab('typography')}
            className={`py-2.5 px-2 rounded-lg font-medium transition-all flex flex-col items-center gap-1 ${
              activeTab === 'typography'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Type className="w-4 h-4" />
            <span className="text-xs font-['Reddit_Sans']">Type</span>
          </button>
          <button
            onClick={() => setActiveTab('components')}
            className={`py-2.5 px-2 rounded-lg font-medium transition-all flex flex-col items-center gap-1 ${
              activeTab === 'components'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Square className="w-4 h-4" />
            <span className="text-xs font-['Reddit_Sans']">Components</span>
          </button>
          <button
            onClick={() => setActiveTab('layout')}
            className={`py-2.5 px-2 rounded-lg font-medium transition-all flex flex-col items-center gap-1 ${
              activeTab === 'layout'
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span className="text-xs font-['Reddit_Sans']">Layout</span>
          </button>
        </div>

        {/* Colors Tab */}
        {activeTab === 'colors' && (
          <div className="space-y-6">
            {/* Brand Image Reference */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Brand Color Reference</h2>
              <div className="bg-white rounded-xl p-4 shadow-md">
                <img src={capitalandBrandColors} alt="CapitaLand Brand Colors" className="w-full rounded-lg" />
              </div>
            </section>

            {/* Primary Brand Colors */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Primary Brand Colors</h2>
              <div className="grid grid-cols-2 gap-4">
                <ColorCard 
                  name="CapitaLand Blue"
                  hex="#00289B"
                  rgb="0, 40, 155"
                  usage="Primary buttons, links, brand elements"
                  contrast="AAA"
                />
                <ColorCard 
                  name="CapitaLand Red"
                  hex="#FF1E28"
                  rgb="255, 30, 40"
                  usage="Accents, errors (use sparingly)"
                  contrast="AA"
                />
              </div>
            </section>

            {/* Neutral Scale */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Premium Neutral Scale</h2>
              <div className="space-y-2">
                <NeutralColorRow name="Neutral 50" hex="#FAFBFC" usage="Premium background" />
                <NeutralColorRow name="Neutral 100" hex="#F5F6F8" usage="Card backgrounds" />
                <NeutralColorRow name="Neutral 200" hex="#E8EAED" usage="Dividers, borders" />
                <NeutralColorRow name="Neutral 300" hex="#D4D7DC" usage="Input borders" />
                <NeutralColorRow name="Neutral 500" hex="#6B7280" usage="Secondary text" />
                <NeutralColorRow name="Neutral 700" hex="#374151" usage="Labels" />
                <NeutralColorRow name="Neutral 900" hex="#111827" usage="Primary text" />
              </div>
            </section>
          </div>
        )}

        {/* Typography Tab */}
        {activeTab === 'typography' && (
          <div className="space-y-6">
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Font Families</h2>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="font-semibold mb-2 text-sm text-neutral-500">PRIMARY FONT</h3>
                  <h2 className="text-3xl font-bold mb-2 font-['Reddit_Sans']">Reddit Sans</h2>
                  <p className="text-neutral-600 font-['Reddit_Sans']">
                    Used for: Headings, UI labels, buttons, body text, input labels
                  </p>
                  <div className="mt-4 space-y-2">
                    <p className="font-['Reddit_Sans'] font-bold">Bold 700 - Headings</p>
                    <p className="font-['Reddit_Sans'] font-semibold">Semibold 600 - Subheadings</p>
                    <p className="font-['Reddit_Sans'] font-medium">Medium 500 - Labels</p>
                    <p className="font-['Reddit_Sans'] font-normal">Regular 400 - Body text</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-6 shadow-md">
                  <h3 className="font-semibold mb-2 text-sm text-neutral-500">PREMIUM ACCENT FONT</h3>
                  <h2 className="text-3xl font-['Cormorant_Garamond']">Garamond Premier Pro</h2>
                  <p className="text-neutral-600 font-['Reddit_Sans'] mt-2">
                    Used for: Short subheadlines, premium section subheads only
                  </p>
                  <p className="text-lg font-['Cormorant_Garamond'] mt-4 text-neutral-700">
                    Your premium living companion
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Type Scale</h2>
              <div className="bg-white rounded-xl p-6 space-y-4 shadow-md">
                <TypeExample size="text-3xl" weight="font-bold" text="Heading 1 - 32px Bold" />
                <TypeExample size="text-2xl" weight="font-bold" text="Heading 2 - 24px Bold" />
                <TypeExample size="text-xl" weight="font-semibold" text="Heading 3 - 20px Semibold" />
                <TypeExample size="text-lg" weight="font-semibold" text="Heading 4 - 18px Semibold" />
                <TypeExample size="text-base" weight="font-normal" text="Body - 16px Regular" />
                <TypeExample size="text-sm" weight="font-normal" text="Small - 14px Regular" />
                <TypeExample size="text-xs" weight="font-normal" text="Caption - 12px Regular" />
              </div>
            </section>
          </div>
        )}

        {/* Components Tab */}
        {activeTab === 'components' && (
          <div className="space-y-6">
            {/* Buttons */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Buttons</h2>
              <div className="bg-white rounded-xl p-6 space-y-4 shadow-md">
                <div>
                  <p className="text-sm font-medium text-neutral-600 mb-2 font-['Reddit_Sans']">Primary</p>
                  <AuthButton variant="primary" fullWidth>Login to Account</AuthButton>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-600 mb-2 font-['Reddit_Sans']">Primary Disabled</p>
                  <AuthButton variant="primary" fullWidth disabled>Login to Account</AuthButton>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-600 mb-2 font-['Reddit_Sans']">Secondary</p>
                  <AuthButton variant="secondary" fullWidth>Continue as Visitor</AuthButton>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-600 mb-2 font-['Reddit_Sans']">Text Button</p>
                  <AuthButton variant="ghost" fullWidth>Forgot password?</AuthButton>
                </div>
              </div>
            </section>

            {/* Input Fields */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Input Fields</h2>
              <div className="bg-white rounded-xl p-6 space-y-4 shadow-md">
                <AuthInput
                  label="Email Address"
                  placeholder="you@example.com"
                  value=""
                  onChange={() => {}}
                />
                <AuthInput
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  value=""
                  onChange={() => {}}
                />
                <AuthInput
                  label="With Error"
                  placeholder="Invalid input"
                  error="This field is required"
                  value=""
                  onChange={() => {}}
                />
                <AuthInput
                  label="With Helper Text"
                  placeholder="Enter phone number"
                  helperText="We'll send an OTP to this number"
                  value=""
                  onChange={() => {}}
                />
              </div>
            </section>

            {/* OTP Input */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">OTP Input</h2>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <p className="text-sm text-neutral-600 mb-4 font-['Reddit_Sans']">6-digit verification code</p>
                <OTPInput value={demoOTP} onChange={setDemoOTP} />
              </div>
            </section>

            {/* Password Strength */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Password Strength</h2>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <AuthInput
                  label="Create Password"
                  type="password"
                  value={demoPassword}
                  onChange={(e) => setDemoPassword(e.target.value)}
                  placeholder="Enter a strong password"
                />
                <PasswordStrength password={demoPassword} />
              </div>
            </section>

            {/* Card Actions */}
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Card Actions</h2>
              <div className="space-y-4">
                <ActionCard
                  icon={<UserCircle className="w-7 h-7" />}
                  title="Login / Register"
                  subtitle="For SPA customers - Access your contracts"
                  onClick={() => {}}
                  variant="primary"
                />
                <ActionCard
                  icon={<Eye className="w-7 h-7" />}
                  title="Continue as Visitor"
                  subtitle="Browse projects and download brochures"
                  onClick={() => {}}
                  variant="default"
                />
              </div>
            </section>
          </div>
        )}

        {/* Layout Tab */}
        {activeTab === 'layout' && (
          <div className="space-y-6">
            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Spacing System</h2>
              <div className="bg-white rounded-xl p-6 space-y-3 shadow-md">
                <SpacingDemo size="4px" label="space-1" />
                <SpacingDemo size="8px" label="space-2" />
                <SpacingDemo size="12px" label="space-3" />
                <SpacingDemo size="16px" label="space-4" />
                <SpacingDemo size="24px" label="space-6" />
                <SpacingDemo size="32px" label="space-8" />
                <SpacingDemo size="48px" label="space-12" />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Border Radius</h2>
              <div className="bg-white rounded-xl p-6 space-y-4 shadow-md">
                <RadiusDemo radius="8px" label="radius-sm (8px)" />
                <RadiusDemo radius="12px" label="radius-md (12px)" />
                <RadiusDemo radius="16px" label="radius-lg (16px)" />
                <RadiusDemo radius="20px" label="radius-xl (20px)" />
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Shadow System</h2>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-6" style={{ boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                  <p className="font-medium font-['Reddit_Sans']">shadow-sm</p>
                  <p className="text-sm text-neutral-600 font-['Reddit_Sans']">Subtle depth</p>
                </div>
                <div className="bg-white rounded-xl p-6" style={{ boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)' }}>
                  <p className="font-medium font-['Reddit_Sans']">shadow-md</p>
                  <p className="text-sm text-neutral-600 font-['Reddit_Sans']">Standard cards</p>
                </div>
                <div className="bg-white rounded-xl p-6" style={{ boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.04)' }}>
                  <p className="font-medium font-['Reddit_Sans']">shadow-lg</p>
                  <p className="text-sm text-neutral-600 font-['Reddit_Sans']">Elevated elements</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold mb-4 font-['Reddit_Sans']">Container Guidelines</h2>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <div className="space-y-4 text-sm font-['Reddit_Sans']">
                  <div>
                    <p className="font-semibold text-neutral-900">Screen Padding:</p>
                    <p className="text-neutral-600">px-6 py-8 (24px horizontal, 32px vertical)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Max Width:</p>
                    <p className="text-neutral-600">max-w-lg (512px) - optimal mobile reading</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Section Spacing:</p>
                    <p className="text-neutral-600">space-y-6 (24px between sections)</p>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Background:</p>
                    <p className="text-neutral-600">#FAFBFC (Neutral 50) - premium, soft</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper Components
function ColorCard({ name, hex, rgb, usage, contrast }: any) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md">
      <div className="h-24" style={{ backgroundColor: hex }} />
      <div className="p-4 space-y-2">
        <h3 className="font-semibold font-['Reddit_Sans']">{name}</h3>
        <div className="text-sm space-y-1 font-['Reddit_Sans']">
          <p className="text-neutral-600">{hex}</p>
          <p className="text-neutral-500 text-xs">RGB {rgb}</p>
          <p className="text-neutral-700 text-xs">{usage}</p>
          <p className="text-xs font-semibold text-green-600">Contrast: {contrast}</p>
        </div>
      </div>
    </div>
  );
}

function NeutralColorRow({ name, hex, usage }: any) {
  return (
    <div className="bg-white rounded-lg p-4 flex items-center gap-4 shadow-sm">
      <div className="w-16 h-16 rounded-lg flex-shrink-0" style={{ backgroundColor: hex }} />
      <div className="flex-1 font-['Reddit_Sans']">
        <p className="font-semibold text-neutral-900">{name}</p>
        <p className="text-sm text-neutral-600">{hex}</p>
        <p className="text-xs text-neutral-500">{usage}</p>
      </div>
    </div>
  );
}

function TypeExample({ size, weight, text }: any) {
  return (
    <p className={`${size} ${weight} font-['Reddit_Sans'] text-neutral-900`}>{text}</p>
  );
}

function SpacingDemo({ size, label }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-20 text-sm font-medium text-neutral-700 font-['Reddit_Sans']">{label}</div>
      <div className="bg-[#00289B] rounded" style={{ width: size, height: '24px' }} />
      <div className="text-sm text-neutral-600 font-['Reddit_Sans']">{size}</div>
    </div>
  );
}

function RadiusDemo({ radius, label }: any) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-1 text-sm font-medium text-neutral-700 font-['Reddit_Sans']">{label}</div>
      <div className="w-20 h-20 bg-blue-100 border-2 border-[#00289B]" style={{ borderRadius: radius }} />
    </div>
  );
}