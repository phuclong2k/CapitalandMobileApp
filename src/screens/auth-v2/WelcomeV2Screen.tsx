import React from 'react';
import { Eye, UserCircle } from 'lucide-react';
import { ActionCard } from '../../components/auth-v2/AuthV2Components';
import { useApp } from '../../context/AppContext';
import { useLanguage } from '../../context/LanguageContext';
// Brand assets
import capitaOneLogo from 'figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png';

export function WelcomeV2Screen() {
  const { setCurrentScreen } = useApp();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Hero Section with Brand Background */}
      <div className="relative bg-gradient-to-br from-[#90533A] via-[#a05d42] to-[#90533A] pt-safe min-h-[45vh]">
        {/* Subtle Background Pattern Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.08)_0%,_transparent_50%)]" />
        
        {/* Content */}
        <div className="relative h-full flex flex-col">
          {/* Status Bar Safe Area */}
          <div className="h-12" />
          
          {/* Logo */}
          <div className="flex justify-center pt-12 pb-8">
            <img
              src={capitaOneLogo}
              alt="CapitaOne"
              className="h-20 w-auto object-contain"
            />
          </div>

          {/* Hero Tagline */}
          <div className="flex-1 flex items-center justify-center px-6 pb-12 text-center">
            <p 
              className="text-white text-2xl leading-relaxed tracking-wide"
              style={{ 
                fontFamily: 'Garamond Premier Pro, Georgia, serif',
                textShadow: '0 2px 12px rgba(0,0,0,0.15)'
              }}
            >
              Inspiring lives,<br />Building communities
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Sheet with Actions */}
      <div className="flex-1 bg-[#E8E8E6] -mt-6">
        <div className="bg-white rounded-t-3xl shadow-lg min-h-full">
          <div className="px-6 pt-8 pb-6">
            {/* Welcome Text */}
            <div className="text-center mb-8">
              <h1 
                className="text-3xl font-bold text-[#382C25] mb-3"
                style={{ fontFamily: 'Reddit Sans, system-ui, sans-serif' }}
              >
                Welcome to Capital Resident
              </h1>
              <p 
                className="text-xl text-[#8E8B7C]"
                style={{ fontFamily: 'Garamond Premier Pro, Georgia, serif' }}
              >
                Your premium living companion
              </p>
            </div>

            {/* Action Cards */}
            <div className="space-y-4 mb-6">
              <ActionCard
                title="Continue as Visitor"
                subtitle="Enter your phone number to browse projects and request consultations"
                icon={<Eye className="w-7 h-7" />}
                onClick={() => setCurrentScreen('auth-v2-visitor-phone')}
                variant="default"
              />

              <ActionCard
                title="Login / Register"
                subtitle="For SPA customers – Access your contracts and payment information"
                icon={<UserCircle className="w-7 h-7" />}
                onClick={() => setCurrentScreen('auth-v2-login')}
                variant="primary"
              />
            </div>

            {/* Note Banner */}
            <div className="p-4 bg-[#CAB9A4]/15 border-2 border-[#90533A]/20 rounded-2xl">
              <p className="text-sm text-[#382C25] text-center leading-relaxed">
                <span className="font-bold text-[#90533A]">Note:</span> Only customers who have completed SPA signing can register an account
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}