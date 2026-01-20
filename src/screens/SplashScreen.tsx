import React, { useEffect } from 'react';
import { Building2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SplashScreen() {
  const { isDeviceSecure, setCurrentScreen } = useApp();

  useEffect(() => {
    // Simulate device integrity check
    const timer = setTimeout(() => {
      if (!isDeviceSecure) {
        setCurrentScreen('blocked-device');
      } else {
        // Check if user has existing session (mock)
        const hasSession = localStorage.getItem('hasSession');
        if (hasSession) {
          setCurrentScreen('customer-home');
        } else {
          // Navigate to Auth v2 Showcase to demonstrate all new screens
          setCurrentScreen('auth-v2-showcase');
        }
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isDeviceSecure, setCurrentScreen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D3648] to-[#1a202e] flex flex-col items-center justify-center">
      <div className="animate-pulse">
        <Building2 className="w-20 h-20 text-white mb-6" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-2">Capital Resident</h1>
      <p className="text-white/70">Your premium living companion</p>
      <div className="mt-12">
        <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    </div>
  );
}