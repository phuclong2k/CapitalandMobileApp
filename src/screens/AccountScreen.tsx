import React, { useState } from 'react';
import { User, Lock, Shield, FileText, HelpCircle, LogOut, ChevronRight, Phone, Mail, Award, Edit2, CreditCard, Home as HomeIcon, MapPin, Building2, Bell, Globe, RotateCcw, TestTube } from 'lucide-react';
import { TopBar } from '../components/ui/TopBar';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { BottomNav } from '../components/ui/BottomNav';
import { LanguageToggle } from '../components/ui/LanguageToggle';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { mockNotifications } from '../data/mockData';

export function AccountScreen() {
  const { user, logout, setCurrentScreen } = useApp();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('account');
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  const unreadCount = mockNotifications.filter(n => !n.isRead).length;

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'home') setCurrentScreen('customer-home');
    else if (tab === 'apartments') setCurrentScreen('my-apartments');
    else if (tab === 'loyalty') setCurrentScreen('loyalty-dashboard');
    else if (tab === 'notifications') setCurrentScreen('notifications');
    else if (tab === 'account') setCurrentScreen('account');
  };

  const handleLogout = () => {
    logout();
    localStorage.removeItem('hasSession');
  };

  const handleResetCCCDVerification = () => {
    // Reset CCCD verification status
    localStorage.removeItem('cccd-verified');
    localStorage.removeItem('cccd-demo-mode');
    // Navigate to home to show unverified banner
    setCurrentScreen('customer-home');
  };

  const handleStartCCCDVerification = () => {
    // Navigate to CCCD verification flow
    setCurrentScreen('cccd-step-1');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <TopBar 
        title="Profile" 
        showBack 
        onBack={() => setCurrentScreen('customer-home')}
      />

      {/* Avatar Section */}
      <div className="flex flex-col items-center pt-8 pb-6">
        <div className="relative">
          <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg border-4 border-white">
            <img 
              src="https://images.unsplash.com/photo-1701463387028-3947648f1337?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhc2lhbiUyMG1hbGUlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjgzMzc1NjV8MA&ixlib=rb-4.1.0&q=80&w=400"
              alt={user?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <button 
            onClick={() => setCurrentScreen('profile-edit')}
            className="absolute bottom-0 right-0 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-gray-100 hover:bg-gray-50 transition-colors"
          >
            <Edit2 className="w-4 h-4 text-[#00289B]" />
          </button>
        </div>
      </div>

      {/* Personal Info Card */}
      <div className="px-6 mb-6">
        <Card padding="lg" className="shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-gray-900">Personal info</h2>
            <button
              onClick={() => setCurrentScreen('profile-edit')}
              className="text-sm font-medium text-[#00289B] hover:underline"
            >
              Edit
            </button>
          </div>

          <div className="space-y-4">
            {/* Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">Name</p>
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              </div>
            </div>

            {/* CCCD (National ID) */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <CreditCard className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">CCCD</p>
                <p className="text-sm font-medium text-gray-900">079094008245</p>
              </div>
            </div>

            {/* Phone number */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">Phone number</p>
                <p className="text-sm font-medium text-gray-900">{user?.phone}</p>
              </div>
            </div>

            {/* E-mail */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">E-mail</p>
                <p className="text-sm font-medium text-gray-900">{user?.email}</p>
              </div>
            </div>

            {/* Home address */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
                <HomeIcon className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-0.5">Home address</p>
                <p className="text-sm font-medium text-gray-900">70 Rainey Street, Apartment 14B, Austin TX 78701</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Account Info Card */}
      <div className="px-6 mb-6">
        <Card padding="lg" className="shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Account info</h2>

          <div className="space-y-1">
            {/* Change Password */}
            <button
              onClick={() => setCurrentScreen('change-password')}
              className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Change password</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            {/* Biometric Login */}
            <div className="w-full flex items-center justify-between p-3 rounded-xl">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Biometric login</span>
              </div>
              <button
                onClick={() => setBiometricEnabled(!biometricEnabled)}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  biometricEnabled ? 'bg-[#00289B]' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
                    biometricEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Language Selection */}
            <LanguageToggle variant="card" showIcon={true} showLabel={true} />

            {/* Personal Data Consent */}
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Personal Data Consent</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-green-600">Granted</span>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </button>

            {/* Terms & Conditions */}
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Terms & Conditions</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            {/* Privacy Policy */}
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Privacy Policy</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            {/* Help Center & FAQs */}
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Help Center & FAQs</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            {/* Contact Support */}
            <button className="w-full flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-900">Contact Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-between p-3 hover:bg-red-50 rounded-xl transition-colors mt-2"
            >
              <div className="flex items-center gap-3">
                <LogOut className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-red-600">Logout</span>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </button>
          </div>
        </Card>
      </div>

      {/* Demo Controls Section */}
      <div className="px-6 mb-6">
        <Card padding="md" className="bg-amber-50 border-2 border-amber-200">
          <div className="flex items-center gap-2 mb-3">
            <TestTube className="w-4 h-4 text-amber-700" />
            <p className="text-xs text-amber-700 font-semibold uppercase tracking-wide">Demo Controls</p>
          </div>
          <div className="space-y-2">
            {/* Start CCCD Verification */}
            <button 
              onClick={handleStartCCCDVerification}
              className="w-full flex items-center justify-between p-3 bg-white hover:bg-amber-50 rounded-lg transition-colors text-left border border-amber-200"
            >
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-900">Xác thực CCCD lại (Demo)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-600" />
            </button>

            {/* Reset CCCD Verification */}
            <button 
              onClick={handleResetCCCDVerification}
              className="w-full flex items-center justify-between p-3 bg-white hover:bg-amber-50 rounded-lg transition-colors text-left border border-amber-200"
            >
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-900">Reset CCCD verification (Demo)</span>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-600" />
            </button>
          </div>
          <p className="text-xs text-amber-700 mt-3 italic">
            Demo controls for presentation purposes
          </p>
        </Card>
      </div>

      {/* Development Section (Keep for prototyping) */}
      <div className="px-6 mb-6">
        <Card padding="md" className="bg-gray-50">
          <p className="text-xs text-gray-500 mb-2 font-semibold uppercase tracking-wide">Development</p>
          <div className="space-y-1">
            <button 
              onClick={() => setCurrentScreen('design-system')}
              className="w-full flex items-center justify-between p-2 hover:bg-white rounded-lg transition-colors text-left"
            >
              <span className="text-sm text-gray-700">Design System</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
            <button 
              onClick={() => setCurrentScreen('ui-refresh-design-system')}
              className="w-full flex items-center justify-between p-2 hover:bg-white rounded-lg transition-colors text-left"
            >
              <span className="text-sm text-gray-700">UI Refresh Design System</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Updated</span>
            </button>
          </div>
        </Card>
      </div>

      {/* App Version */}
      <div className="text-center text-xs text-gray-500 mb-6">
        Capital Resident v1.0.0
      </div>

      <BottomNav
        activeId={activeTab}
        onNavigate={handleNavigate}
        items={[
          { id: 'home', icon: <HomeIcon className="w-6 h-6" />, label: 'Home' },
          { id: 'apartments', icon: <Building2 className="w-6 h-6" />, label: 'Apartments' },
          { id: 'loyalty', icon: <Award className="w-6 h-6" />, label: 'Loyalty' },
          { id: 'notifications', icon: <Bell className="w-6 h-6" />, label: 'Notifications', badge: unreadCount },
          { id: 'account', icon: <User className="w-6 h-6" />, label: 'Account' }
        ]}
      />
    </div>
  );
}