import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Check, X } from 'lucide-react';

// ============================================
// AUTH V2 REUSABLE COMPONENTS
// Modern, Asana-inspired design system
// ============================================

interface AuthInputProps {
  label?: string;
  type?: 'text' | 'email' | 'password' | 'tel';
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  maxLength?: number;
}

export function AuthInput({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  helperText,
  icon,
  disabled,
  maxLength
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = type === 'password' && showPassword ? 'text' : type;

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-900 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          maxLength={maxLength}
          className={`
            w-full h-14 px-4 ${icon ? 'pl-12' : ''} ${type === 'password' ? 'pr-12' : ''}
            bg-gray-50 border-2 rounded-2xl
            text-base text-gray-900 placeholder:text-gray-400
            transition-all duration-200
            focus:outline-none focus:bg-white focus:border-[#90533A] focus:ring-4 focus:ring-[#90533A]/10
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-[#d4183d] bg-red-50' : 'border-gray-200'}
          `}
        />
        {type === 'password' && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        )}
      </div>
      {error && (
        <p className="mt-2 text-sm text-[#d4183d] flex items-center gap-1">
          <X className="w-4 h-4" />
          {error}
        </p>
      )}
      {helperText && !error && (
        <p className="mt-2 text-sm text-gray-600">{helperText}</p>
      )}
    </div>
  );
}

interface AuthButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
  type?: 'button' | 'submit';
}

export function AuthButton({
  children,
  onClick,
  variant = 'primary',
  disabled,
  loading,
  fullWidth = true,
  icon,
  type = 'button'
}: AuthButtonProps) {
  const baseClasses = `
    h-14 px-6 rounded-2xl font-semibold text-base
    transition-all duration-200
    flex items-center justify-center gap-2
    ${fullWidth ? 'w-full' : ''}
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  const variantClasses = {
    primary: `
      bg-[#90533A] text-white
      hover:bg-[#7a4531] active:bg-[#6a3b29]
      shadow-lg shadow-[#90533A]/20
      hover:shadow-xl hover:shadow-[#90533A]/30
      disabled:hover:bg-[#90533A] disabled:hover:shadow-lg
    `,
    secondary: `
      bg-white text-[#90533A] border-2 border-[#90533A]
      hover:bg-[#CAB9A4]/10 active:bg-[#CAB9A4]/20
      disabled:hover:bg-white
    `,
    ghost: `
      bg-transparent text-[#90533A]
      hover:bg-[#CAB9A4]/10 active:bg-[#CAB9A4]/20
      disabled:hover:bg-transparent
    `
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]}`}
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </button>
  );
}

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

export function OTPInput({ length = 6, value, onChange, error }: OTPInputProps) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, digit: string) => {
    if (!/^\d*$/.test(digit)) return;

    const newValue = value.split('');
    newValue[index] = digit;
    onChange(newValue.join(''));

    // Auto-focus next input
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, length);
    if (/^\d+$/.test(pastedData)) {
      onChange(pastedData.padEnd(length, ''));
    }
  };

  return (
    <div className="flex gap-3 justify-center" onPaste={handlePaste}>
      {Array.from({ length }).map((_, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={value[index] || ''}
          onChange={(e) => handleChange(index, e.target.value)}
          onKeyDown={(e) => handleKeyDown(index, e)}
          className={`
            w-12 h-14 text-center text-2xl font-bold
            bg-gray-50 border-2 rounded-xl
            transition-all duration-200
            focus:outline-none focus:bg-white focus:border-[#90533A] focus:ring-4 focus:ring-[#90533A]/10
            ${error ? 'border-[#d4183d] bg-red-50' : 'border-gray-200'}
          `}
        />
      ))}
    </div>
  );
}

interface ActionCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onClick: () => void;
  variant?: 'default' | 'primary';
}

export function ActionCard({ title, subtitle, icon, onClick, variant = 'default' }: ActionCardProps) {
  const isPrimary = variant === 'primary';

  return (
    <button
      onClick={onClick}
      className={`
        w-full p-6 rounded-3xl text-left
        transition-all duration-200
        flex items-start gap-4
        ${isPrimary 
          ? 'bg-gradient-to-br from-[#90533A]/8 to-[#90533A]/3 border-2 border-[#90533A] shadow-lg hover:shadow-xl' 
          : 'bg-white border-2 border-[#8E8B7C]/30 shadow-md hover:shadow-lg'
        }
        hover:-translate-y-0.5 active:translate-y-0
      `}
    >
      <div
        className={`
          w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0
          ${isPrimary
            ? 'bg-gradient-to-br from-[#90533A] to-[#7a4531] shadow-lg'
            : 'bg-[#CAB9A4]/20'
          }
        `}
      >
        <div className={isPrimary ? 'text-white' : 'text-[#90533A]'}>
          {icon}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-bold text-[#382C25] mb-1">
          {title}
        </h3>
        <p className="text-sm text-[#8E8B7C] leading-relaxed">
          {subtitle}
        </p>
      </div>
    </button>
  );
}

interface SegmentedControlProps {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function SegmentedControl({ options, value, onChange }: SegmentedControlProps) {
  return (
    <div className="bg-[#E8E8E6]/50 p-1 rounded-2xl flex gap-1">
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => onChange(option.value)}
          className={`
            flex-1 py-3 px-4 rounded-xl font-semibold text-sm
            transition-all duration-200
            ${value === option.value
              ? 'bg-white text-[#90533A] shadow-md'
              : 'text-[#8E8B7C] hover:text-[#382C25]'
            }
          `}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const checks = [
    { label: 'At least 8 characters', test: password.length >= 8 },
    { label: 'One uppercase letter', test: /[A-Z]/.test(password) },
    { label: 'One number', test: /\d/.test(password) },
    { label: 'One special character', test: /[!@#$%^&*(),.?":{}|<>]/.test(password) }
  ];

  const passedChecks = checks.filter((c) => c.test).length;
  const strength = passedChecks === 0 ? 0 : passedChecks <= 2 ? 1 : passedChecks === 3 ? 2 : 3;
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong'];
  const strengthColors = ['bg-gray-200', 'bg-[#FF1E28]', 'bg-orange-400', 'bg-green-500'];

  return (
    <div className="space-y-3">
      {password.length > 0 && (
        <>
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((level) => (
              <div
                key={level}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  level <= strength ? strengthColors[strength] : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          {strength > 0 && (
            <p className={`text-sm font-medium ${strength === 3 ? 'text-green-600' : strength === 2 ? 'text-orange-500' : 'text-[#FF1E28]'}`}>
              Password strength: {strengthLabels[strength]}
            </p>
          )}
        </>
      )}
      <div className="space-y-2">
        {checks.map((check, index) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div
              className={`w-4 h-4 rounded-full flex items-center justify-center ${
                check.test ? 'bg-green-500' : 'bg-gray-200'
              }`}
            >
              {check.test && <Check className="w-3 h-3 text-white" />}
            </div>
            <span className={check.test ? 'text-gray-900' : 'text-gray-500'}>
              {check.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HeroSectionProps {
  children: React.ReactNode;
  backgroundImage?: string;
}

export function HeroSection({ children, backgroundImage }: HeroSectionProps) {
  return (
    <div className="relative bg-gradient-to-br from-[#90533A] via-[#a05d42] to-[#90533A] pt-safe">
      {/* Background Image/Pattern */}
      {backgroundImage && (
        <div className="absolute inset-0 opacity-20">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      {/* Content */}
      <div className="relative">
        {children}
      </div>
    </div>
  );
}

interface BottomSheetProps {
  children: React.ReactNode;
}

export function BottomSheet({ children }: BottomSheetProps) {
  return (
    <div className="relative bg-white rounded-t-[32px] shadow-2xl -mt-8">
      {/* Handle */}
      <div className="flex justify-center pt-4 pb-2">
        <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
      </div>
      
      {/* Content */}
      <div className="px-6 pb-8">
        {children}
      </div>
    </div>
  );
}