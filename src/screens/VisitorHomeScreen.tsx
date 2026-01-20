import React from 'react';
import { Building2, Download, MessageSquare, Calendar, ChevronRight, Home, Newspaper, UserCircle, FileCheck, Shield, CheckCircle, X } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockProjects } from '../data/mockData';
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function VisitorHomeScreen() {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = React.useState('home');
  const [cccdBannerDismissed, setCccdBannerDismissed] = React.useState(false);
  
  // Check CCCD verification status
  const isCCCDVerified = localStorage.getItem('cccd-verified') === 'true';

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'projects') setCurrentScreen('projects-list');
    else if (tab === 'news') setCurrentScreen('news-events-list');
    else if (tab === 'account') setCurrentScreen('auth-v2-login');
  };

  const handleStartCCCDVerification = () => {
    // Store return target for after CCCD completion
    localStorage.setItem('cccd-return-screen', 'visitor-home');
    setCurrentScreen('cccd-step-1');
  };

  const handleDismissBanner = () => {
    setCccdBannerDismissed(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header - Premium CapitaLand Branded */}
      <div className="relative bg-gradient-to-br from-[#90533A] to-[#7a4531] text-white px-6 pt-12 pb-8 overflow-hidden">
        {/* Background Logo Watermark */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
          <img 
            src={capitaOneLogo} 
            alt="" 
            className="w-full max-w-xs object-contain"
            style={{ filter: 'brightness(0) invert(1)' }}
          />
        </div>
        
        {/* Subtle Skyline Pattern at Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        {/* Content */}
        <div className="relative z-10">
          <h1 className="text-2xl font-bold mb-2 text-white font-['Reddit_Sans']">Discover Your Dream Home</h1>
          <p className="text-white/90 font-['Reddit_Sans']">Premium living by CapitaLand</p>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="px-6 -mt-4">
        <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
          <img 
            src={mockProjects[0].thumbnail} 
            alt="Featured"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
            <Badge variant="warning" size="sm" className="mb-2">New Launch</Badge>
            <h3 className="font-bold text-lg">{mockProjects[0].name}</h3>
            <p className="text-sm text-white/90">{mockProjects[0].location}</p>
          </div>
        </div>
      </div>

      {/* CCCD Verification Banner - NOT VERIFIED */}
      {!isCCCDVerified && !cccdBannerDismissed && (
        <div className="px-6 mt-6">
          <Card padding="md" className="relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-bold text-white">Xác thực CCCD</h3>
                  <Badge variant="default" size="sm" className="bg-white/20 text-white border-white/30">
                    Chưa xác thực
                  </Badge>
                </div>
                <p className="text-sm text-white/90 mb-3">
                  Xác thực để sử dụng đầy đủ tính năng
                </p>
                <div className="flex gap-2">
                  <Button 
                    variant="secondary"
                    size="sm"
                    onClick={handleStartCCCDVerification}
                    className="bg-white hover:bg-gray-50 flex-1"
                    style={{ color: '#f59e0b' }}
                  >
                    Bắt đầu xác thực
                  </Button>
                  <Button 
                    variant="ghost"
                    size="sm"
                    onClick={handleDismissBanner}
                    className="text-white hover:bg-white/10"
                  >
                    Để sau
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* CCCD Verification Banner - VERIFIED */}
      {isCCCDVerified && (
        <div className="px-6 mt-6">
          <Card padding="md" className="relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-white">Xác thực CCCD</h3>
                  <Badge variant="success" size="sm" className="bg-white/20 text-white border-white/30">
                    Đã xác thực
                  </Badge>
                </div>
                <p className="text-sm text-white/90">
                  Bạn đã hoàn tất xác thực danh tính
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Quick Actions */}
      <div className="px-6 mt-6">
        <div className="grid grid-cols-2 gap-3">
          <Card padding="none" className="shadow-md hover:shadow-lg transition-shadow">
            <button
              onClick={() => setCurrentScreen('projects-list')}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(144, 83, 58, 0.1)' }}>
                <Building2 className="w-5 h-5" style={{ color: '#90533A' }} />
              </div>
              <div className="font-semibold text-gray-900 mb-1">View Projects</div>
              <div className="text-xs text-gray-600">Browse our portfolio</div>
            </button>
          </Card>

          <Card padding="none" className="shadow-md hover:shadow-lg transition-shadow">
            <button
              onClick={() => setCurrentScreen('brochure-download')}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(144, 83, 58, 0.1)' }}>
                <Download className="w-5 h-5" style={{ color: '#90533A' }} />
              </div>
              <div className="font-semibold text-gray-900 mb-1">Brochures</div>
              <div className="text-xs text-gray-600">Download materials</div>
            </button>
          </Card>

          <Card padding="none" className="shadow-md hover:shadow-lg transition-shadow">
            <button
              onClick={() => setCurrentScreen('request-consultation')}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(144, 83, 58, 0.1)' }}>
                <MessageSquare className="w-5 h-5" style={{ color: '#90533A' }} />
              </div>
              <div className="font-semibold text-gray-900 mb-1">Consult</div>
              <div className="text-xs text-gray-600">Request a callback</div>
            </button>
          </Card>

          <Card padding="none" className="shadow-md hover:shadow-lg transition-shadow">
            <button
              onClick={() => setCurrentScreen('showroom-booking')}
              className="w-full p-4 text-left hover:bg-gray-50 transition-colors rounded-xl"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: 'rgba(144, 83, 58, 0.1)' }}>
                <Calendar className="w-5 h-5" style={{ color: '#90533A' }} />
              </div>
              <div className="font-semibold text-gray-900 mb-1">Visit</div>
              <div className="text-xs text-gray-600">Book showroom tour</div>
            </button>
          </Card>
        </div>
      </div>

      {/* Featured Projects */}
      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Featured Projects</h2>
          <button 
            onClick={() => setCurrentScreen('projects-list')}
            className="text-sm font-medium flex items-center gap-1"
            style={{ color: '#90533A' }}
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <div className="space-y-3">
          {mockProjects.slice(0, 2).map((project) => (
            <Card 
              key={project.id} 
              padding="none"
              className="shadow-md hover:shadow-lg transition-shadow"
              onClick={() => {
                setCurrentScreen('project-detail');
              }}
            >
              <div className="flex gap-4 p-3">
                <img 
                  src={project.thumbnail} 
                  alt={project.name}
                  className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Badge 
                    variant={project.status === 'Now Selling' ? 'success' : 'default'}
                    size="sm"
                    className="mb-2"
                  >
                    {project.status}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 mb-1 truncate">{project.name}</h3>
                  <p className="text-sm text-gray-600 mb-1">{project.location}</p>
                  {project.priceRange && (
                    <p className="text-sm font-medium" style={{ color: '#90533A' }}>{project.priceRange}</p>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Refundable Booking Forms Section */}
      <div className="px-6 mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Refundable Booking Forms</h2>
          <button 
            onClick={() => setCurrentScreen('rbf-center')}
            className="text-sm font-medium flex items-center gap-1"
            style={{ color: '#90533A' }}
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <Card 
          padding="md"
          className="shadow-md hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => setCurrentScreen('rbf-center')}
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(144, 83, 58, 0.1)' }}>
              <FileCheck className="w-6 h-6" style={{ color: '#90533A' }} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Digital Signing Center</h3>
              <p className="text-sm text-gray-600">View and sign your booking forms with KYTA</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </Card>
      </div>

      {/* CTA to Login */}
      <div className="px-6 mt-8 mb-6">
        <Card padding="md" className="relative overflow-hidden shadow-lg" style={{ background: 'linear-gradient(135deg, #90533A 0%, #7a4531 100%)' }}>
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-[0.05]">
            <img 
              src={capitaOneLogo} 
              alt="" 
              className="w-full h-full object-cover"
              style={{ filter: 'brightness(0) invert(1)' }}
            />
          </div>
          
          <div className="relative z-10">
            <h3 className="font-bold mb-2 text-white">Already a Customer?</h3>
            <p className="text-sm text-white/90 mb-4">
              Login to access your contract details, payment schedule, and loyalty rewards
            </p>
            <Button 
              variant="secondary"
              size="sm"
              fullWidth
              onClick={() => setCurrentScreen('auth-v2-login')}
              className="bg-white hover:bg-gray-50"
              style={{ color: '#90533A' }}
            >
              Login to Your Account
            </Button>
          </div>
        </Card>
      </div>

      {/* Demo Controls - For Presentation */}
      <div className="px-6 mb-6">
        <Card padding="md" className="bg-gray-100 border-2 border-dashed border-gray-300">
          <div className="text-center">
            <p className="text-xs font-semibold text-gray-600 mb-3">🎭 Demo Controls (Presentation Only)</p>
            <div className="space-y-2">
              <Button
                variant="secondary"
                size="sm"
                fullWidth
                onClick={() => {
                  localStorage.setItem('cccd-return-screen', 'visitor-home');
                  setCurrentScreen('cccd-step-1');
                }}
                className="bg-white hover:bg-gray-50 text-gray-700 border border-gray-300"
              >
                🔄 Replay CCCD Verification
              </Button>
              <Button
                variant="ghost"
                size="sm"
                fullWidth
                onClick={() => {
                  localStorage.removeItem('cccd-verified');
                  localStorage.removeItem('cccd-demo-mode');
                  setCccdBannerDismissed(false);
                  window.location.reload();
                }}
                className="text-gray-600 hover:bg-gray-200"
              >
                ♻️ Reset CCCD to Not Verified
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        activeId={activeTab}
        onNavigate={handleTabChange}
        items={[
          { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
          { id: 'projects', label: 'Projects', icon: <Building2 className="w-5 h-5" /> },
          { id: 'news', label: 'News', icon: <Newspaper className="w-5 h-5" /> },
          { id: 'account', label: 'Account', icon: <UserCircle className="w-5 h-5" /> },
        ]}
      />
    </div>
  );
}