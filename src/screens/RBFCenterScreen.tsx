import React, { useState, useEffect } from 'react';
import { Home, Building2, Award, Bell, User, FileCheck, ChevronRight, Clock, Newspaper, UserCircle } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { BottomNav } from '../components/ui/BottomNav';
import { useApp } from '../context/AppContext';
import { mockRefundableBookingForms, mockNotifications } from '../data/mockData';

export function RBFCenterScreen() {
  const { goBack, setCurrentScreen, user } = useApp();
  const [activeTab, setActiveTab] = useState('');
  
  // Check for filter from notification deep link
  const initialFilter = localStorage.getItem('rbfCenterFilter') || 'all';
  const [activeFilter, setActiveFilter] = useState<'all' | 'Chưa ký' | 'Đã ký'>(
    initialFilter as 'all' | 'Chưa ký' | 'Đã ký'
  );

  // Clear the filter from localStorage after using it
  useEffect(() => {
    if (localStorage.getItem('rbfCenterFilter')) {
      localStorage.removeItem('rbfCenterFilter');
    }
  }, []);

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;
  const isVisitor = user?.type === 'visitor';

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    
    if (isVisitor) {
      // Visitor navigation
      if (tab === 'home') setCurrentScreen('visitor-home');
      else if (tab === 'projects') setCurrentScreen('projects-list');
      else if (tab === 'news') setCurrentScreen('news-events-list');
      else if (tab === 'account') setCurrentScreen('auth-v2-login');
    } else {
      // Customer navigation
      if (tab === 'home') setCurrentScreen('customer-home');
      else if (tab === 'apartments') setCurrentScreen('my-apartments');
      else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
      else if (tab === 'notifications') setCurrentScreen('notifications');
      else if (tab === 'account') setCurrentScreen('account');
    }
  };

  // Helper to check if a form has been signed in session
  const getFormStatus = (formId: string, originalStatus: string) => {
    const isSignedInSession = localStorage.getItem(`rbf-${formId}-signed`) === 'true';
    return isSignedInSession ? 'Đã ký' : originalStatus;
  };

  // Filter forms based on selected filter with updated statuses
  const filteredForms = mockRefundableBookingForms.filter(f => {
    const currentStatus = getFormStatus(f.id, f.status);
    return activeFilter === 'all' || currentStatus === activeFilter;
  });

  // Count updated statuses
  const pendingCount = mockRefundableBookingForms.filter(f => 
    getFormStatus(f.id, f.status) === 'Chưa ký'
  ).length;
  const signedCount = mockRefundableBookingForms.filter(f => 
    getFormStatus(f.id, f.status) === 'Đã ký'
  ).length;

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Refundable Booking Forms" 
        showBack 
        onBack={goBack}
      />

      <div className="px-6 py-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card padding="md" className="text-center">
            <p className="text-2xl font-bold text-gray-900">{mockRefundableBookingForms.length}</p>
            <p className="text-xs text-gray-600 mt-1">Total</p>
          </Card>
          <Card padding="md" className="text-center bg-amber-50 border-amber-200">
            <p className="text-2xl font-bold text-amber-700">
              {pendingCount}
            </p>
            <p className="text-xs text-amber-700 mt-1">Pending</p>
          </Card>
          <Card padding="md" className="text-center bg-green-50 border-green-200">
            <p className="text-2xl font-bold text-green-700">
              {signedCount}
            </p>
            <p className="text-xs text-green-700 mt-1">Signed</p>
          </Card>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === 'all'
                ? 'bg-[#00289B] text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-[#00289B]'
            }`}
          >
            All ({mockRefundableBookingForms.length})
          </button>
          <button
            onClick={() => setActiveFilter('Chưa ký')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === 'Chưa ký'
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-amber-600'
            }`}
          >
            Chưa ký ({pendingCount})
          </button>
          <button
            onClick={() => setActiveFilter('Đã ký')}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              activeFilter === 'Đã ký'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:border-green-600'
            }`}
          >
            Đã ký ({signedCount})
          </button>
        </div>

        {/* Forms List */}
        {filteredForms.length > 0 ? (
          <div className="space-y-3">
            {filteredForms.map((form) => {
              const currentStatus = getFormStatus(form.id, form.status);
              return (
              <Card
                key={form.id}
                padding="md"
                className="hover:shadow-lg transition-all cursor-pointer"
                onClick={() => {
                  localStorage.setItem('selectedRBFId', form.id);
                  setCurrentScreen('rbf-detail');
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    currentStatus === 'Chưa ký' 
                      ? 'bg-amber-100' 
                      : 'bg-green-100'
                  }`}>
                    <FileCheck className={`w-6 h-6 ${
                      currentStatus === 'Chưa ký'
                        ? 'text-amber-600'
                        : 'text-green-600'
                    }`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* Document Name */}
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                      {form.documentName}
                    </h3>

                    {/* Booking Number */}
                    <p className="text-sm text-gray-600 mb-2">
                      Booking No: <span className="font-medium">{form.bookingNumber}</span>
                    </p>

                    {/* Last Updated */}
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Updated: {formatDateTime(form.lastUpdated)}</span>
                    </div>
                  </div>

                  {/* Status Badge + Arrow */}
                  <div className="flex flex-col items-end gap-2">
                    <Badge 
                      variant={currentStatus === 'Chưa ký' ? 'warning' : 'success'}
                      size="sm"
                    >
                      {currentStatus}
                    </Badge>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </Card>
              );
            })}
          </div>
        ) : (
          <Card padding="lg" className="text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileCheck className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">No forms found</h3>
            <p className="text-sm text-gray-600">
              {activeFilter === 'all' 
                ? 'You don\'t have any refundable booking forms yet.'
                : `No forms with status "${activeFilter}".`}
            </p>
          </Card>
        )}
      </div>

      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={
          isVisitor
            ? [
                { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Home' },
                { id: 'projects', icon: <Building2 className="w-6 h-6" />, label: 'Projects' },
                { id: 'news', icon: <Newspaper className="w-6 h-6" />, label: 'News' },
                { id: 'account', icon: <UserCircle className="w-6 h-6" />, label: 'Account' }
              ]
            : [
                { id: 'home', icon: <Home className="w-6 h-6" />, label: 'Home' },
                { id: 'apartments', icon: <Building2 className="w-6 h-6" />, label: 'Apartments' },
                { id: 'loyalty', icon: <Award className="w-6 h-6" />, label: 'Loyalty' },
                { id: 'notifications', icon: <Bell className="w-6 h-6" />, label: 'Notifications', badge: unreadCount },
                { id: 'account', icon: <User className="w-6 h-6" />, label: 'Account' }
              ]
        }
      />
    </div>
  );
}