import React, { useState, useEffect } from 'react';
import { Home, Building2, Award, Bell, User, CreditCard, AlertCircle, TrendingUp, Calendar, ChevronRight, MapPin, Newspaper, PartyPopper, FileText, Eye, EyeOff, ChevronDown, Key, Users, QrCode, X, Phone, FileCheck, ShieldCheck, ShieldAlert } from 'lucide-react';
import { BottomNav } from '../components/ui/BottomNav';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Alert } from '../components/ui/Alert';
import { Button } from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { mockApartments, mockPaymentSchedule, mockNotifications, mockHandoverStatus, mockRefundableBookingForms } from '../data/mockData';
import { formatCurrency, getDaysUntil } from '../utils/format';

export function CustomerHomeScreen() {
  const { user, setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState('home');
  const [showBalance, setShowBalance] = useState(true);
  const [qrSeed, setQrSeed] = useState(Date.now());
  const [countdown, setCountdown] = useState(30);
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrRefreshing, setQrRefreshing] = useState(false);
  
  // Check CCCD verification status
  const [isCCCDVerified, setIsCCCDVerified] = useState(false);
  const [showVerificationBanner, setShowVerificationBanner] = useState(true);

  // Check verification status on mount and when returning to screen
  useEffect(() => {
    const checkVerification = () => {
      const verified = localStorage.getItem('cccd-verified') === 'true';
      setIsCCCDVerified(verified);
    };
    
    checkVerification();
    
    // Listen for verification changes
    const interval = setInterval(checkVerification, 500);
    
    return () => clearInterval(interval);
  }, []);

  // QR auto-refresh every 30 seconds - ONLY when modal is open
  useEffect(() => {
    if (!showQrModal) return;

    // Reset countdown when modal opens
    setCountdown(30);
    setQrSeed(Date.now());

    const refreshInterval = setInterval(() => {
      setQrRefreshing(true);
      setQrSeed(Date.now());
      setCountdown(30);
      setTimeout(() => setQrRefreshing(false), 500); // Animation duration
    }, 30000);

    const countdownInterval = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) return 30;
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(refreshInterval);
      clearInterval(countdownInterval);
    };
  }, [showQrModal]);

  // Generate simple QR-like grid based on seed
  const generateQRGrid = (seed: number, size: number = 21) => {
    const grid: boolean[][] = [];
    let random = seed;
    
    // Simple pseudo-random number generator
    const nextRandom = () => {
      random = (random * 9301 + 49297) % 233280;
      return random / 233280;
    };

    for (let i = 0; i < size; i++) {
      grid[i] = [];
      for (let j = 0; j < size; j++) {
        // Add finder patterns (corners)
        if ((i < 7 && j < 7) || (i < 7 && j >= size - 7) || (i >= size - 7 && j < 7)) {
          const isEdge = (i === 0 || i === 6 || j === 0 || j === 6) && 
                         ((i < 7 && j < 7) || (i < 7 && j >= size - 7) || (i >= size - 7 && j < 7));
          const isCorner = (i >= 2 && i <= 4 && j >= 2 && j <= 4) ||
                          (i >= 2 && i <= 4 && j >= size - 5 && j <= size - 3) ||
                          (i >= size - 5 && i <= size - 3 && j >= 2 && j <= 4);
          grid[i][j] = isEdge || isCorner;
        } else {
          grid[i][j] = nextRandom() > 0.5;
        }
      }
    }
    return grid;
  };

  const QRCodeVisual = ({ seed, size = 21, scale = 4 }: { seed: number; size?: number; scale?: number }) => {
    const grid = generateQRGrid(seed, size);
    
    return (
      <svg 
        width={size * scale} 
        height={size * scale} 
        viewBox={`0 0 ${size} ${size}`}
        className="bg-white"
      >
        {grid.map((row, i) =>
          row.map((cell, j) =>
            cell ? (
              <rect
                key={`${i}-${j}`}
                x={j}
                y={i}
                width={1}
                height={1}
                fill="#000000"
              />
            ) : null
          )
        )}
      </svg>
    );
  };

  const maskCCCD = (cccd: string) => {
    if (!cccd || cccd.length < 12) return cccd;
    return `${cccd.slice(0, 3)}****${cccd.slice(-3)}`;
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const nextPayment = mockPaymentSchedule.find(p => p.status === 'unpaid');
  const daysUntilPayment = nextPayment ? getDaysUntil(nextPayment.dueDate) : 0;
  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  // Calculate total asset value and payment progress
  const totalAssetValue = mockApartments.reduce((sum, apt) => sum + apt.totalValue, 0);
  const totalPaid = mockPaymentSchedule
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);
  const totalOutstanding = mockPaymentSchedule
    .filter(p => p.status === 'unpaid')
    .reduce((sum, p) => sum + p.amount, 0);
  const paymentPercentage = totalAssetValue > 0 ? (totalPaid / totalAssetValue) * 100 : 0;

  // Mock tier progress
  const tierProgress = {
    current: 'Gold',
    accumulated: 208000000, // 208M VND
    nextTier: 'Platinum',
    nextTierThreshold: 300000000 // 300M VND
  };
  const tierPercentage = (tierProgress.accumulated / tierProgress.nextTierThreshold) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      {/* Header - Greeting Area */}
      <div className="bg-white px-6 pt-12 pb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-gray-500 text-sm mb-1">Welcome 👋</p>
            <h1 className="text-2xl font-bold text-gray-900">{user?.name}</h1>
          </div>
          <button 
            onClick={() => setCurrentScreen('notifications')}
            className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Bell className="w-6 h-6 text-gray-700" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF1E28] rounded-full" />
            )}
          </button>
        </div>

        {/* Total Asset Value Card */}
        <Card padding="none" className="bg-gradient-to-br from-[#00289B] to-[#004BB5] shadow-lg">
          <div className="p-5">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-white/90">Your Total Asset</p>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-xs font-medium text-white hover:bg-white/30 transition-colors">
                  {mockApartments.length} {mockApartments.length === 1 ? 'unit' : 'units'}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
                >
                  {showBalance ? (
                    <Eye className="w-4 h-4 text-white" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-white" />
                  )}
                </button>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">
              {showBalance ? formatCurrency(totalAssetValue) : '••••••••'}
            </h2>
          </div>
        </Card>
      </div>

      {/* Loyalty Tier Progress */}
      <div className="px-6 mb-6">
        <Card padding="md">
          {/* Loyalty Status Header */}
          <div 
            className="flex items-center justify-between mb-3 cursor-pointer"
            onClick={() => setCurrentScreen('loyalty-dashboard')}
          >
            <h3 className="font-semibold text-gray-900">Loyalty Status</h3>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>

          {/* Tier Progress */}
          <div 
            className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200 cursor-pointer"
            onClick={() => setCurrentScreen('loyalty-dashboard')}
          >
            <Award className="w-8 h-8 text-amber-500" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{tierProgress.current}</span>
                <span className="text-xs text-gray-500">{tierProgress.nextTier}</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full transition-all"
                  style={{ width: `${tierPercentage}%` }}
                />
              </div>
              <p className="text-xs text-gray-600 mt-1">
                {formatCurrency(tierProgress.nextTierThreshold - tierProgress.accumulated)} more to reach {tierProgress.nextTier}
              </p>
            </div>
          </div>

          {/* Customer Info Sub-card */}
          <div 
            onClick={() => setShowQrModal(true)}
            className="bg-gradient-to-br from-gray-50 to-gray-100 p-4 rounded-2xl cursor-pointer hover:shadow-md transition-all active:scale-[0.98]"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h4 className="font-semibold text-gray-900 text-sm">My Profile</h4>
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">
                <QrCode className="w-5 h-5 text-[#00289B]" />
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-900">{user?.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{user?.cccd ? maskCCCD(user.cccd) : 'N/A'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{user?.phone || 'N/A'}</span>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 pt-2 border-t border-gray-300">
              <QrCode className="w-3.5 h-3.5 text-[#00289B]" />
              <p className="text-xs text-[#00289B] font-medium">
                Tap to show your personal QR
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Payment Alert */}
      {nextPayment && daysUntilPayment <= 30 && (
        <div className="px-6 mb-6">
          <Alert type={daysUntilPayment <= 7 ? 'warning' : 'info'}>
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <strong>Payment Due {daysUntilPayment <= 7 ? 'Soon' : `in ${daysUntilPayment} days`}</strong>
                <p className="text-sm mt-1">
                  {nextPayment.installmentName}: {formatCurrency(nextPayment.amount)}
                </p>
              </div>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => setCurrentScreen('payment-schedule')}
              >
                View
              </Button>
            </div>
          </Alert>
        </div>
      )}

      {/* CCCD Verification Banner */}
      {showVerificationBanner && (
        <div className="px-6 mb-6">
          {!isCCCDVerified ? (
            <Card 
              padding="none" 
              className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 shadow-md"
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShieldAlert className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-bold text-gray-900">Xác thực CCCD</h3>
                      <Badge variant="warning" size="sm">Chưa xác thực</Badge>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">
                      Vui lòng xác thực CCCD để sử dụng đầy đủ tính năng như ký hợp đồng điện tử, đặt lịch bàn giao căn hộ.
                    </p>
                    <div className="flex items-center gap-3">
                      <Button
                        size="sm"
                        onClick={() => setCurrentScreen('cccd-step-1')}
                        className="flex-1"
                      >
                        Bắt đầu xác thực
                      </Button>
                      <button
                        onClick={() => setShowVerificationBanner(false)}
                        className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
                      >
                        Để sau
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ) : (
            <Card 
              padding="none" 
              className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200"
            >
              <div className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900">CCCD đã xác thực</h3>
                      <Badge variant="success" size="sm">Đã xác thực</Badge>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">
                      Tài khoản của bạn đã được xác minh
                    </p>
                  </div>
                  <button
                    onClick={() => setCurrentScreen('cccd-step-1')}
                    className="px-3 py-1.5 text-xs font-medium text-green-700 hover:text-green-900 bg-green-100 hover:bg-green-200 rounded-lg transition-colors"
                  >
                    Xác thực lại
                  </button>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Discover Section */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Discover</h2>
        
        {/* Modern Quick Action Tiles Panel - Now with 2 rows */}
        <Card padding="lg">
          <div className="grid grid-cols-4 gap-4">
            {/* Row 1 */}
            {/* View Contracts */}
            <button
              onClick={() => setCurrentScreen('contracts-list')}
              className="flex flex-col items-center group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all group-active:scale-95">
                <FileText className="w-7 h-7 text-[#00289B]" />
              </div>
              <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                Contracts
              </span>
            </button>

            {/* Events */}
            <button
              onClick={() => setCurrentScreen('events-list')}
              className="flex flex-col items-center group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all group-active:scale-95">
                <Users className="w-7 h-7 text-[#00289B]" />
              </div>
              <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                Events
              </span>
            </button>

            {/* View Projects */}
            <button
              onClick={() => setCurrentScreen('projects-list')}
              className="flex flex-col items-center group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all group-active:scale-95">
                <Building2 className="w-7 h-7 text-[#00289B]" />
              </div>
              <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                Projects
              </span>
            </button>

            {/* Book Visit */}
            <button
              onClick={() => setCurrentScreen('showroom-booking')}
              className="flex flex-col items-center group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-[#00289B]/10 to-[#00289B]/5 rounded-2xl flex items-center justify-center mb-2 group-hover:shadow-md transition-all group-active:scale-95">
                <Calendar className="w-7 h-7 text-[#00289B]" />
              </div>
              <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                Book Visit
              </span>
            </button>
          </div>
        </Card>
      </div>

      {/* Handover Ready Alert (Conditional) */}
      {mockHandoverStatus.some(h => h.status === 'Ready for Handover') && (
        <div className="px-6 mt-6">
          {mockHandoverStatus
            .filter(h => h.status === 'Ready for Handover')
            .map(handover => {
              const apartment = mockApartments.find(a => a.id === handover.apartmentId);
              if (!apartment) return null;
              
              return (
                <Alert key={handover.apartmentId} type="success">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <Key className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <strong className="text-green-900">Handover Ready!</strong>
                        <p className="text-sm mt-1 text-green-800">
                          {apartment.projectName} ({apartment.unitCode}) is ready for handover
                        </p>
                      </div>
                    </div>
                    <Button 
                      size="sm" 
                      variant="secondary"
                      onClick={() => {
                        localStorage.setItem('selectedApartmentId', handover.apartmentId);
                        setCurrentScreen('handover-status');
                      }}
                    >
                      Book
                    </Button>
                  </div>
                </Alert>
              );
            })}
        </div>
      )}

      {/* Refundable Booking Forms Section */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-gray-900">Refundable Booking Forms</h2>
            {(() => {
              // Count pending forms with session check
              const pendingCount = mockRefundableBookingForms.filter(f => {
                const isSignedInSession = localStorage.getItem(`rbf-${f.id}-signed`) === 'true';
                const currentStatus = isSignedInSession ? 'Đã ký' : f.status;
                return currentStatus === 'Chưa ký';
              }).length;
              
              return pendingCount > 0 && (
                <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                  {pendingCount} pending
                </span>
              );
            })()}
          </div>
          <button 
            onClick={() => setCurrentScreen('rbf-center')}
            className="text-sm text-[#00289B] font-medium flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <Card
          padding="md"
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => setCurrentScreen('rbf-center')}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileCheck className="w-6 h-6 text-amber-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-gray-900">Booking Forms</h3>
                {(() => {
                  const pendingCount = mockRefundableBookingForms.filter(f => {
                    const isSignedInSession = localStorage.getItem(`rbf-${f.id}-signed`) === 'true';
                    const currentStatus = isSignedInSession ? 'Đã ký' : f.status;
                    return currentStatus === 'Chưa ký';
                  }).length;
                  
                  return pendingCount > 0 && (
                    <Badge variant="warning" size="sm">
                      {pendingCount} pending signature
                    </Badge>
                  );
                })()}
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Review and sign your refundable booking forms
              </p>
              <p className="text-xs text-gray-500">
                Total forms: {mockRefundableBookingForms.length} • 
                Signed: {mockRefundableBookingForms.filter(f => {
                  const isSignedInSession = localStorage.getItem(`rbf-${f.id}-signed`) === 'true';
                  return isSignedInSession || f.status === 'Đã ký';
                }).length}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
          </div>
        </Card>
      </div>

      {/* My Apartments Summary */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">My Apartments</h2>
          <button 
            onClick={() => setCurrentScreen('my-apartments')}
            className="text-sm text-[#2D3648] font-medium flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        <Card padding="none" onClick={() => {
          setCurrentScreen('apartment-detail');
        }}>
          <div className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <Badge variant={mockApartments[0].status === 'Paying' ? 'warning' : 'success'} size="sm">
                  {mockApartments[0].status}
                </Badge>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">{mockApartments[0].projectName}</h3>
            <p className="text-sm text-gray-600 mb-3">Unit {mockApartments[0].unitCode}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Total Value</p>
                <p className="font-semibold text-gray-900">{formatCurrency(mockApartments[0].totalValue)}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">Paid</p>
                <p className="font-semibold text-green-600">{mockApartments[0].paymentProgress}%</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Construction Progress */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">Construction Updates</h2>
        </div>
        
        <Card 
          padding="md" 
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => setCurrentScreen('construction-updates')}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">75% Complete</h3>
              <p className="text-sm text-gray-600 mb-2">
                The Metropole Residences is progressing on schedule
              </p>
              <p className="text-xs text-gray-500">Last updated: Jan 10, 2026</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
          </div>
        </Card>
      </div>

      {/* News & Events */}
      <div className="px-6 mt-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-900">News & Events</h2>
          <button 
            onClick={() => setCurrentScreen('news-events-list')}
            className="text-sm text-[#00289B] font-medium flex items-center gap-1"
          >
            View All
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3">
          {/* News Item 1 */}
          <Card 
            padding="none"
            onClick={() => setCurrentScreen('news-event-detail')}
          >
            <div className="p-4 flex gap-3">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=200&h=200&fit=crop"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="info" size="sm">News</Badge>
                  <span className="text-xs text-gray-500">Jan 12, 2026</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                  CapitaLand Opens New Premium Showroom
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  Experience luxury living at our state-of-the-art showroom featuring the latest interior designs
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
          </Card>

          {/* Event Item 2 */}
          <Card 
            padding="none"
            onClick={() => setCurrentScreen('news-event-detail')}
          >
            <div className="p-4 flex gap-3">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                <PartyPopper className="w-8 h-8 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="warning" size="sm">Event</Badge>
                  <span className="text-xs text-gray-500">Jan 18, 2026</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                  VIP Customer Appreciation Day
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  Join us for an exclusive event with special offers and refreshments
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
          </Card>

          {/* News Item 3 */}
          <Card 
            padding="none"
            onClick={() => setCurrentScreen('news-event-detail')}
          >
            <div className="p-4 flex gap-3">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&h=200&fit=crop"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="info" size="sm">News</Badge>
                  <span className="text-xs text-gray-500">Jan 8, 2026</span>
                </div>
                <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                  New Smart Home Features Launched
                </h3>
                <p className="text-xs text-gray-600 line-clamp-2">
                  Discover the latest smart home technology integrated into all new units
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            </div>
          </Card>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
          { id: 'apartments', label: 'Apartments', icon: <Building2 className="w-5 h-5" /> },
          { id: 'loyalty', label: 'Loyalty', icon: <Award className="w-5 h-5" /> },
          { id: 'notifications', label: 'Inbox', icon: <Bell className="w-5 h-5" />, badge: unreadCount },
          { id: 'account', label: 'Account', icon: <User className="w-5 h-5" /> },
        ]}
      />

      {/* QR Fullscreen Modal */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-6">
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={() => setShowQrModal(false)}
              className="absolute -top-12 right-0 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* QR Code Container */}
            <div className="bg-white p-8 rounded-3xl shadow-2xl">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">My Personal QR</h2>
                <p className="text-sm text-gray-600">{user?.name}</p>
                <p className="text-xs text-gray-500 mt-1">{user?.cccd ? maskCCCD(user.cccd) : 'N/A'}</p>
              </div>

              {/* Large QR Code with Refresh Animation */}
              <div className="flex justify-center mb-6 relative">
                <div className={`p-4 bg-white border-4 border-gray-200 rounded-2xl transition-all duration-500 ${qrRefreshing ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
                  <QRCodeVisual seed={qrSeed} size={21} scale={10} />
                </div>
                
                {/* Refresh Indicator */}
                {qrRefreshing && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-[#00289B] border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="text-center space-y-2">
                <div className="flex items-center justify-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${qrRefreshing ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                  <p className="text-sm text-gray-600">
                    {qrRefreshing ? 'Refreshing QR...' : 'QR refreshes every 30 seconds'}
                  </p>
                </div>
                <p className="text-xs text-gray-500">
                  Next refresh in {countdown}s
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}