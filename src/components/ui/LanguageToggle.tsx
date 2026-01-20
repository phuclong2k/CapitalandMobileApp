import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'inline' | 'card';
  showIcon?: boolean;
  showLabel?: boolean;
}

export function LanguageToggle({ 
  variant = 'inline', 
  showIcon = true,
  showLabel = true 
}: LanguageToggleProps) {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (newLanguage: 'vi' | 'en') => {
    setLanguage(newLanguage);
  };

  if (variant === 'card') {
    return (
      <div className="w-full p-3 rounded-xl">
        {showLabel && (
          <div className="flex items-center gap-3 mb-3">
            {showIcon && <Globe className="w-5 h-5 text-gray-600" />}
            <span className="text-sm font-medium text-gray-900">
              {language === 'vi' ? 'Ngôn ngữ' : 'Language'}
            </span>
          </div>
        )}
        <div className={showLabel && showIcon ? 'ml-8 flex gap-2' : 'flex gap-2'}>
          <button
            onClick={() => handleLanguageChange('vi')}
            className={`flex-1 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
              language === 'vi'
                ? 'bg-[#90533A] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🇻🇳 Tiếng Việt
          </button>
          <button
            onClick={() => handleLanguageChange('en')}
            className={`flex-1 px-4 py-2.5 rounded-xl font-medium text-sm transition-all ${
              language === 'en'
                ? 'bg-[#90533A] text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            🇬🇧 English
          </button>
        </div>
      </div>
    );
  }

  // Inline variant
  return (
    <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full p-1">
      <button
        onClick={() => handleLanguageChange('vi')}
        className={`px-3 py-1.5 rounded-full font-medium text-sm transition-all ${
          language === 'vi'
            ? 'bg-[#90533A] text-white shadow-sm'
            : 'text-gray-700 hover:bg-gray-200'
        }`}
      >
        🇻🇳 VN
      </button>
      <button
        onClick={() => handleLanguageChange('en')}
        className={`px-3 py-1.5 rounded-full font-medium text-sm transition-all ${
          language === 'en'
            ? 'bg-[#90533A] text-white shadow-sm'
            : 'text-gray-700 hover:bg-gray-200'
        }`}
      >
        🇬🇧 EN
      </button>
    </div>
  );
}