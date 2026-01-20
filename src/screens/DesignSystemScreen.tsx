import React, { useState } from 'react';
import { ArrowLeft, Check, X, Info, AlertCircle, AlertTriangle, CheckCircle, Loader2, Star, Heart, ChevronDown, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Alert } from '../components/ui/Alert';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { QuickReferenceGuide } from '../components/ui/QuickReference';

export function DesignSystemScreen() {
  const { setCurrentScreen } = useApp();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'components' | 'reference'>('components');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => setCurrentScreen('account')}
            className="w-11 h-11 -ml-2 flex items-center justify-center hover:bg-gray-100 active:bg-gray-200 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-semibold">Design System</h1>
            <p className="text-sm text-gray-600">Components & Tokens</p>
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-8">
        {/* Tab Navigation */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('components')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all ${
              activeTab === 'components'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Components
          </button>
          <button
            onClick={() => setActiveTab('reference')}
            className={`flex-1 py-2.5 px-4 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              activeTab === 'reference'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Quick Reference
          </button>
        </div>

        {/* Components Tab */}
        {activeTab === 'components' && (
          <>
        {/* Color Palette */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Color Palette</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Brand Colors</h3>
              <div className="grid grid-cols-2 gap-3">
                <ColorSwatch 
                  color="#2D3648" 
                  name="Primary Dark" 
                  contrast="AAA"
                  usage="Headers, CTAs"
                />
                <ColorSwatch 
                  color="#1a202e" 
                  name="Primary Darker" 
                  contrast="AAA"
                  usage="Gradients"
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Neutral Colors</h3>
              <div className="grid grid-cols-2 gap-3">
                <ColorSwatch 
                  color="#111827" 
                  name="Gray 900" 
                  contrast="AAA"
                  usage="Body text"
                />
                <ColorSwatch 
                  color="#374151" 
                  name="Gray 700" 
                  contrast="AA"
                  usage="Secondary text"
                />
                <ColorSwatch 
                  color="#6B7280" 
                  name="Gray 500" 
                  contrast="AA"
                  usage="Placeholders"
                />
                <ColorSwatch 
                  color="#F9FAFB" 
                  name="Gray 50" 
                  contrast="N/A"
                  usage="Backgrounds"
                  light
                />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-3">Semantic Colors</h3>
              <div className="grid grid-cols-2 gap-3">
                <ColorSwatch 
                  color="#059669" 
                  name="Success" 
                  contrast="AA"
                  usage="Success states"
                />
                <ColorSwatch 
                  color="#DC2626" 
                  name="Error" 
                  contrast="AA"
                  usage="Error states"
                />
                <ColorSwatch 
                  color="#F59E0B" 
                  name="Warning" 
                  contrast="AA"
                  usage="Warning states"
                />
                <ColorSwatch 
                  color="#3B82F6" 
                  name="Info" 
                  contrast="AA"
                  usage="Info states"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Typography Scale */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Typography Scale</h2>
          <div className="bg-white rounded-xl p-6 space-y-4">
            <TypeRow size="text-3xl" label="Heading 1" weight="font-bold" example="32px / Bold" />
            <TypeRow size="text-2xl" label="Heading 2" weight="font-bold" example="24px / Bold" />
            <TypeRow size="text-xl" label="Heading 3" weight="font-semibold" example="20px / Semibold" />
            <TypeRow size="text-lg" label="Heading 4" weight="font-semibold" example="18px / Semibold" />
            <TypeRow size="text-base" label="Body" weight="font-normal" example="16px / Regular" />
            <TypeRow size="text-sm" label="Small" weight="font-normal" example="14px / Regular" />
            <TypeRow size="text-xs" label="Caption" weight="font-normal" example="12px / Regular" />
          </div>
        </section>

        {/* Spacing System */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Spacing System (8pt Grid)</h2>
          <div className="bg-white rounded-xl p-6 space-y-3">
            <SpacingRow size="2" pixels="8px" usage="Compact spacing" />
            <SpacingRow size="3" pixels="12px" usage="Small gaps" />
            <SpacingRow size="4" pixels="16px" usage="Default spacing" />
            <SpacingRow size="6" pixels="24px" usage="Section spacing" />
            <SpacingRow size="8" pixels="32px" usage="Large spacing" />
            <SpacingRow size="12" pixels="48px" usage="XL spacing" />
          </div>
        </section>

        {/* Buttons */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Buttons</h2>
          <div className="space-y-4">
            {/* Primary Buttons */}
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Primary (min-height: 44px)</h3>
              <div className="space-y-3">
                <Button variant="primary" fullWidth>Default State</Button>
                <Button variant="primary" fullWidth disabled>Disabled State</Button>
                <Button variant="primary" fullWidth>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Loading State
                </Button>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Secondary</h3>
              <div className="space-y-3">
                <Button variant="secondary" fullWidth>Default State</Button>
                <Button variant="secondary" fullWidth disabled>Disabled State</Button>
              </div>
            </div>

            {/* Outline Buttons */}
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Outline</h3>
              <div className="space-y-3">
                <Button variant="outline" fullWidth>Default State</Button>
                <Button variant="outline" fullWidth disabled>Disabled State</Button>
              </div>
            </div>

            {/* Ghost Buttons */}
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Ghost</h3>
              <div className="space-y-3">
                <Button variant="ghost" fullWidth>Default State</Button>
                <Button variant="ghost" fullWidth disabled>Disabled State</Button>
              </div>
            </div>

            {/* Icon Buttons (44x44 tap target) */}
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Icon Buttons (44x44px)</h3>
              <div className="flex gap-3">
                <button 
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors"
                  aria-label="Favorite"
                >
                  <Heart className="w-5 h-5" />
                </button>
                <button 
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors"
                  aria-label="Star"
                >
                  <Star className="w-5 h-5" />
                </button>
                <button 
                  className="w-11 h-11 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-colors"
                  disabled
                  aria-label="Disabled"
                >
                  <Check className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Input Fields */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Input Fields</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Default State</label>
                <Input 
                  placeholder="Enter text here" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Filled State</label>
                <Input 
                  value="john.doe@email.com"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Disabled State</label>
                <Input 
                  placeholder="Disabled input" 
                  disabled
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Error State</label>
                <Input 
                  placeholder="Invalid input" 
                  className="border-red-500 focus:ring-red-500"
                />
                <p className="text-sm text-red-600 mt-1">This field is required</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">With Icon</label>
                <div className="relative">
                  <Input 
                    placeholder="Search..." 
                    className="pl-10"
                  />
                  <Info className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Cards</h2>
          <div className="space-y-4">
            <Card>
              <div className="p-6">
                <h3 className="font-semibold mb-2">Default Card</h3>
                <p className="text-sm text-gray-600">
                  Cards use consistent padding (24px) and border radius (12px).
                </p>
              </div>
            </Card>

            <Card>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold mb-1">Interactive Card</h3>
                    <p className="text-sm text-gray-600">Tap target meets 44px minimum</p>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                <Button variant="primary" fullWidth>Action Button</Button>
              </div>
            </Card>

            <button className="w-full text-left hover:bg-gray-50 active:bg-gray-100 transition-colors rounded-xl">
              <Card>
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold mb-1">Pressable Card</h3>
                    <p className="text-sm text-gray-600">Full card is tappable</p>
                  </div>
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </Card>
            </button>
          </div>
        </section>

        {/* Badges */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Badges</h2>
          <div className="bg-white rounded-xl p-6">
            <div className="flex flex-wrap gap-3">
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="default">Default</Badge>
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Alerts</h2>
          <div className="space-y-3">
            <Alert type="success">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-green-900">Success</h4>
                  <p className="text-sm text-green-800 mt-1">Your action was completed successfully.</p>
                </div>
              </div>
            </Alert>

            <Alert type="warning">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-yellow-900">Warning</h4>
                  <p className="text-sm text-yellow-800 mt-1">Please review before proceeding.</p>
                </div>
              </div>
            </Alert>

            <Alert type="error">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-red-900">Error</h4>
                  <p className="text-sm text-red-800 mt-1">Something went wrong. Please try again.</p>
                </div>
              </div>
            </Alert>

            <Alert type="info">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium text-blue-900">Information</h4>
                  <p className="text-sm text-blue-800 mt-1">Here's some helpful information.</p>
                </div>
              </div>
            </Alert>
          </div>
        </section>

        {/* Loading States */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Loading States</h2>
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Skeleton Loaders</h3>
              <div className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>

            <div className="bg-white rounded-xl p-6">
              <h3 className="text-sm font-medium text-gray-700 mb-4">Card Skeleton</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-3 w-3/4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 flex items-center justify-center py-12">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-gray-400 mx-auto mb-3" />
                <p className="text-sm text-gray-600">Loading content...</p>
              </div>
            </div>
          </div>
        </section>

        {/* Empty States */}
        <section>
          <h2 className="text-lg font-semibold mb-4">Empty States</h2>
          <div className="space-y-4">
            <EmptyState
              icon={AlertCircle}
              title="No data available"
              description="There's nothing to show here yet. Try adding some content."
              action={
                <Button variant="primary">Add Content</Button>
              }
            />
          </div>
        </section>

        {/* Accessibility Guidelines */}
        <section className="pb-8">
          <h2 className="text-lg font-semibold mb-4">Accessibility Guidelines</h2>
          <div className="bg-white rounded-xl p-6 space-y-4">
            <GuidelineItem 
              icon={Check}
              title="WCAG AA Contrast"
              description="All text meets 4.5:1 contrast ratio for normal text, 3:1 for large text"
            />
            <GuidelineItem 
              icon={Check}
              title="Touch Targets"
              description="All interactive elements are minimum 44x44px for easy tapping"
            />
            <GuidelineItem 
              icon={Check}
              title="Readable Typography"
              description="Base font size 16px, line-height 1.5 for optimal readability"
            />
            <GuidelineItem 
              icon={Check}
              title="Semantic Structure"
              description="Proper heading hierarchy and ARIA labels for screen readers"
            />
            <GuidelineItem 
              icon={Check}
              title="Focus States"
              description="Clear visual focus indicators for keyboard navigation"
            />
            <GuidelineItem 
              icon={Check}
              title="Color Independence"
              description="Information not conveyed by color alone (icons + text)"
            />
          </div>
        </section>
          </>
        )}

        {/* Quick Reference Tab */}
        {activeTab === 'reference' && (
          <QuickReferenceGuide />
        )}
      </div>
    </div>
  );
}

// Helper Components
function ColorSwatch({ color, name, contrast, usage, light = false }: { 
  color: string; 
  name: string; 
  contrast: string;
  usage: string;
  light?: boolean;
}) {
  return (
    <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
      <div 
        className="h-20 flex items-end p-3"
        style={{ backgroundColor: color }}
      >
        <span className={`text-xs font-medium ${light ? 'text-gray-900' : 'text-white'}`}>
          {color}
        </span>
      </div>
      <div className="p-3 space-y-1">
        <div className="font-medium text-sm">{name}</div>
        <div className="text-xs text-gray-600">{usage}</div>
        <div className="text-xs font-medium text-green-600">Contrast: {contrast}</div>
      </div>
    </div>
  );
}

function TypeRow({ size, label, weight, example }: { 
  size: string; 
  label: string; 
  weight: string;
  example: string;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <div className="flex-1">
        <div className={`${size} ${weight}`}>The quick brown fox</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium text-gray-900">{label}</div>
        <div className="text-xs text-gray-500">{example}</div>
      </div>
    </div>
  );
}

function SpacingRow({ size, pixels, usage }: { size: string; pixels: string; usage: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-20 text-sm font-medium text-gray-900">p-{size}</div>
      <div className="flex-1 flex items-center gap-3">
        <div 
          className="bg-blue-500 rounded"
          style={{ width: pixels, height: '24px' }}
        />
        <div className="text-sm text-gray-600">{pixels}</div>
      </div>
      <div className="text-xs text-gray-500">{usage}</div>
    </div>
  );
}

function GuidelineItem({ icon: Icon, title, description }: { 
  icon: React.ElementType; 
  title: string; 
  description: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-green-600" />
      </div>
      <div className="flex-1 pt-0.5">
        <h4 className="font-medium text-sm mb-1">{title}</h4>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}