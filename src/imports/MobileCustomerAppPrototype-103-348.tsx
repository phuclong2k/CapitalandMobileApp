import svgPaths from "./svg-uijo2lzokm";
import imgImageCapitaOne from "figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png";
import React, { useState } from 'react';
import { Globe } from 'lucide-react';

// Translation object
const translations = {
  vi: {
    login: 'Đăng nhập',
    welcomeBack: 'Chào mừng trở lại',
    loginToAccount: 'Đăng nhập vào tài khoản',
    customerType: 'Loại khách hàng',
    individual: 'Cá nhân',
    business: 'Doanh nghiệp',
    cccd: 'CCCD',
    enterCCCD: 'Nhập số CCCD của bạn',
    cccdNote: 'Sử dụng CCCD đã đăng ký trong hồ sơ PSS của bạn',
    verifyEmail: 'Xác thực qua Email',
    emailNote: 'Chúng tôi sẽ gửi mã xác thực đến email đã đăng ký trong hồ sơ PSS của bạn để đảm bảo an toàn.',
    continue: 'Tiếp tục',
    orLoginWith: 'Hoặc đăng nhập với',
    faceId: 'Face ID / Touch ID',
    noAccount: 'Chưa có tài khoản?',
    register: 'Đăng ký',
    selectLanguage: 'Chọn ngôn ngữ',
    english: 'English',
    vietnamese: 'Tiếng Việt',
  },
  en: {
    login: 'Login',
    welcomeBack: 'Welcome Back',
    loginToAccount: 'Login to your account',
    customerType: 'Customer Type',
    individual: 'Individual',
    business: 'Business',
    cccd: 'ID Card',
    enterCCCD: 'Enter your ID card number',
    cccdNote: 'Use the ID card registered in your PSS profile',
    verifyEmail: 'Verify via Email',
    emailNote: 'We will send a verification code to the email registered in your PSS profile for security.',
    continue: 'Continue',
    orLoginWith: 'Or login with',
    faceId: 'Face ID / Touch ID',
    noAccount: "Don't have an account?",
    register: 'Register',
    selectLanguage: 'Select Language',
    english: 'English',
    vietnamese: 'Tiếng Việt',
  },
};

type Language = 'vi' | 'en';

interface LanguageProps {
  lang: Language;
}

function Label({ lang }: LanguageProps) {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">{translations[lang].customerType}</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[56.78px] size-[15.983px] top-[13.98px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g clipPath="url(#clip0_103_378)" id="Icon">
          <path d={svgPaths.p712f400} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
        <defs>
          <clipPath id="clip0_103_378">
            <rect fill="white" height="15.9826" width="15.9826" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button({ lang }: LanguageProps) {
  return (
    <div className="absolute bg-white h-[43.966px] left-[3.98px] rounded-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-[3.98px] w-[189.178px]" data-name="Button">
      <Icon />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[107.24px] not-italic text-[#00289b] text-[14px] text-center top-[9.98px] translate-x-[-50%] whitespace-pre">{translations[lang].individual}</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[37.61px] size-[15.983px] top-[13.98px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g clipPath="url(#clip0_103_352)" id="Icon">
          <path d="M6.65941 7.99129H9.32317" id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M6.65941 5.32753H9.32317" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p2385ee0} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p14551800} id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p312f7540} id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
        <defs>
          <clipPath id="clip0_103_352">
            <rect fill="white" height="15.9826" width="15.9826" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1({ lang }: LanguageProps) {
  return (
    <div className="absolute h-[43.966px] left-[205.14px] rounded-[10px] top-[3.98px] w-[189.196px]" data-name="Button">
      <Icon1 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[106.57px] not-italic text-[#4a5565] text-[14px] text-center top-[9.98px] translate-x-[-50%] whitespace-pre">{translations[lang].business}</p>
    </div>
  );
}

function Container({ lang }: LanguageProps) {
  return (
    <div className="bg-[#f3f4f6] h-[51.93px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Button lang={lang} />
      <Button1 lang={lang} />
    </div>
  );
}

function Container1({ lang }: LanguageProps) {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[83.913px] items-start relative shrink-0 w-full" data-name="Container">
      <Label lang={lang} />
      <Container lang={lang} />
    </div>
  );
}

function Label1({ lang }: LanguageProps) {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">{translations[lang].cccd}</p>
    </div>
  );
}

function PhoneInput({ lang }: LanguageProps) {
  return (
    <div className="absolute bg-[#f9fafb] h-[55.984px] left-0 rounded-[16px] top-0 w-[398.321px]" data-name="Phone Input">
      <div className="content-stretch flex items-center overflow-clip pl-[48px] pr-[16px] py-0 relative rounded-[inherit] size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#99a1af] text-[16px] whitespace-pre">{translations[lang].enterCCCD}</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.83%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3175 13.3218">
            <path d={svgPaths.p307d59c0} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[41.67%_8.33%_58.33%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3175 1.66523">
            <path d="M0.832614 0.832614H17.4849" id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[15.98px] size-[19.983px] top-[17.99px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Container3({ lang }: LanguageProps) {
  return (
    <div className="h-[55.984px] relative shrink-0 w-full" data-name="Container">
      <PhoneInput lang={lang} />
      <Container2 />
    </div>
  );
}

function AuthInput({ lang }: LanguageProps) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[83.967px] items-start left-0 top-0 w-[398.321px]" data-name="AuthInput">
      <Label1 lang={lang} />
      <Container3 lang={lang} />
    </div>
  );
}

function Paragraph({ lang }: LanguageProps) {
  return (
    <div className="absolute h-[16.001px] left-[3.98px] top-[91.95px] w-[394.339px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px] whitespace-pre">{translations[lang].cccdNote}</p>
    </div>
  );
}

function Container4({ lang }: LanguageProps) {
  return (
    <div className="h-[107.95px] relative shrink-0 w-full" data-name="Container">
      <AuthInput lang={lang} />
      <Paragraph lang={lang} />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_103_361)" id="Icon">
          <path d={svgPaths.p5656000} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p354afc0} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_103_361">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph1({ lang }: LanguageProps) {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">{translations[lang].verifyEmail}</p>
    </div>
  );
}

function Paragraph2({ lang }: LanguageProps) {
  return (
    <div className="h-[38.992px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#4a5565] text-[12px] top-[-1.85px] w-[321px] whitespace-pre-wrap">{translations[lang].emailNote}</p>
    </div>
  );
}

function Container5({ lang }: LanguageProps) {
  return (
    <div className="flex-[1_0_0] h-[62.975px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Paragraph1 lang={lang} />
        <Paragraph2 lang={lang} />
      </div>
    </div>
  );
}

function Container6({ lang }: LanguageProps) {
  return (
    <div className="bg-[#eff6ff] h-[97.247px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#bedbff] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex gap-[11.982px] items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <Icon3 />
        <Container5 lang={lang} />
      </div>
    </div>
  );
}

function AuthButton({ lang }: LanguageProps) {
  return (
    <div className="bg-[#90533a] h-[55.984px] opacity-50 relative rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(144,83,58,0.2),0px_4px_6px_-4px_rgba(144,83,58,0.2)] shrink-0 w-full" data-name="AuthButton">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-0 relative size-full">
          <p className="font-['Arial:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-pre">{translations[lang].continue}</p>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return <div className="absolute border-[#d1d5dc] border-solid border-t-[1.153px] h-[1.153px] left-0 top-[25.41px] w-[398.321px]" data-name="Container" />;
}

function Text({ lang }: LanguageProps) {
  return (
    <div className="absolute bg-white content-stretch flex h-[20.001px] items-start left-[120.96px] px-[16px] py-0 top-[15.98px] w-[156.402px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] whitespace-pre">{translations[lang].orLoginWith}</p>
    </div>
  );
}

function Container8({ lang }: LanguageProps) {
  return (
    <div className="h-[51.966px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Text lang={lang} />
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[119.5px] size-[19.983px] top-[18px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_103_365)" id="Icon">
          <path d={svgPaths.p1eb36400} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p36b7d080} id="Vector_2" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p3205d100} id="Vector_3" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p37d23200} id="Vector_4" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M1.66523 13.3218H1.67355" id="Vector_5" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p3b05a00} id="Vector_6" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p2a957880} id="Vector_7" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.pa20dd80} id="Vector_8" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p263b2f00} id="Vector_9" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_103_365">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function AuthButton1({ lang }: LanguageProps) {
  return (
    <div className="bg-white h-[55.984px] relative rounded-[16px] shrink-0 w-full" data-name="AuthButton">
      <div aria-hidden="true" className="absolute border-[#90533a] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon4 />
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-[213.47px] not-italic text-[#90533a] text-[16px] text-center top-[14.14px] translate-x-[-50%] whitespace-pre">{translations[lang].faceId}</p>
    </div>
  );
}

function Text1({ lang }: LanguageProps) {
  return (
    <div className="absolute content-stretch flex h-[20.758px] items-start left-[99.81px] top-[17.14px] w-[138.96px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#4a5565] text-[16px] text-center whitespace-pre">{translations[lang].noAccount}</p>
    </div>
  );
}

function Button2({ lang }: LanguageProps) {
  return (
    <div className="absolute h-[24.001px] left-[238.77px] top-[15.98px] w-[59.732px]" data-name="Button">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-[30.5px] not-italic text-[#00289b] text-[16px] text-center top-[-1.85px] translate-x-[-50%] whitespace-pre">{translations[lang].register}</p>
    </div>
  );
}

function Container9({ lang }: LanguageProps) {
  return (
    <div className="h-[39.983px] relative shrink-0 w-full" data-name="Container">
      <Text1 lang={lang} />
      <Button2 lang={lang} />
    </div>
  );
}

function Container10({ lang }: LanguageProps) {
  return (
    <div className="content-stretch flex flex-col gap-[19.983px] h-[612.924px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 lang={lang} />
      <Container4 lang={lang} />
      <Container6 lang={lang} />
      <AuthButton lang={lang} />
      <Container8 lang={lang} />
      <AuthButton1 lang={lang} />
      <Container9 lang={lang} />
    </div>
  );
}

function Container11({ lang }: LanguageProps) {
  return (
    <div className="bg-white h-[668.89px] relative rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pb-0 pt-[31.983px] px-[23.983px] relative size-full">
        <Container10 lang={lang} />
      </div>
    </div>
  );
}

function Container12({ lang }: LanguageProps) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col h-[711.468px] items-start left-0 top-[299.89px] w-[446.287px]" data-name="Container">
      <Container11 lang={lang} />
    </div>
  );
}

function Container13() {
  return <div className="absolute h-[323.868px] left-0 top-0 w-[446.287px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 446.29 323.87\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(0 -55.142 -55.142 0 446.29 0)\\\'><stop stop-color=\\\'rgba(255,255,255,0.08)\\\' offset=\\\'0\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.5\\\'/></radialGradient></defs></svg>')" }} />;
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p1a18e00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M15.8197 9.99137H4.16307" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[14px] shrink-0 size-[39.983px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Heading1({ lang }: LanguageProps) {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[89.787px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-1.85px] whitespace-pre">{translations[lang].login}</p>
      </div>
    </div>
  );
}

function LanguageSelector({ lang, onClick }: { lang: Language; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="bg-[rgba(255,255,255,0.1)] relative rounded-[14px] shrink-0 h-[39.983px] px-3 flex items-center gap-1.5 hover:bg-[rgba(255,255,255,0.15)] transition-colors"
      data-name="LanguageSelector"
    >
      <Globe className="w-4 h-4 text-white" />
      <span className="font-['Arial:Bold',sans-serif] text-white text-[14px] uppercase">{lang}</span>
    </button>
  );
}

function Container15({ lang, onLanguageClick }: { lang: Language; onLanguageClick: () => void }) {
  return (
    <div className="h-[71.949px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[23.983px] pr-[24.001px] py-0 relative size-full">
          <Button3 />
          <Heading1 lang={lang} />
          <LanguageSelector lang={lang} onClick={onLanguageClick} />
        </div>
      </div>
    </div>
  );
}

function ImageCapitaOne() {
  return (
    <div className="absolute h-[63.984px] left-[156.73px] top-[47.98px] w-[132.816px]" data-name="Image (CapitaOne)">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageCapitaOne} />
    </div>
  );
}

function Heading({ lang }: LanguageProps) {
  return (
    <div className="absolute content-stretch flex h-[32.001px] items-start left-[23.98px] top-[135.95px] w-[398.321px]" data-name="Heading 1">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[24px] text-center text-white whitespace-pre-wrap">{translations[lang].welcomeBack}</p>
    </div>
  );
}

function Paragraph3({ lang }: LanguageProps) {
  return (
    <div className="absolute h-[28.001px] left-[23.98px] top-[175.93px] w-[398.321px]" data-name="Paragraph">
      <p className="absolute font-['Georgia:Regular','Noto_Sans:Regular',sans-serif] leading-[28px] left-[199.8px] text-[18px] text-[rgba(255,255,255,0.9)] text-center top-[-0.54px] translate-x-[-50%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
        {translations[lang].loginToAccount}
      </p>
    </div>
  );
}

function Container16({ lang }: LanguageProps) {
  return (
    <div className="h-[251.919px] relative shrink-0 w-full" data-name="Container">
      <ImageCapitaOne />
      <Heading lang={lang} />
      <Paragraph3 lang={lang} />
    </div>
  );
}

function Container17({ lang, onLanguageClick }: { lang: Language; onLanguageClick: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col h-[323.868px] items-start left-0 top-0 w-[446.287px]" data-name="Container">
      <Container15 lang={lang} onLanguageClick={onLanguageClick} />
      <Container16 lang={lang} />
    </div>
  );
}

function Container18({ lang, onLanguageClick }: { lang: Language; onLanguageClick: () => void }) {
  return (
    <div className="absolute bg-gradient-to-b from-[#00289b] h-[323.868px] left-0 to-[#00289b] top-0 via-1/2 w-[446.287px]" data-name="Container">
      <Container13 />
      <Container17 lang={lang} onLanguageClick={onLanguageClick} />
    </div>
  );
}

function LanguageBottomSheet({ isOpen, onClose, onSelect, currentLang }: { 
  isOpen: boolean; 
  onClose: () => void; 
  onSelect: (lang: Language) => void;
  currentLang: Language;
}) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />
      
      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-[24px] z-50 shadow-[0px_-10px_30px_rgba(0,0,0,0.15)] animate-slideUp">
        <div className="max-w-lg mx-auto">
          {/* Handle */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-10 h-1 bg-gray-300 rounded-full" />
          </div>
          
          {/* Header */}
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="font-['Arial:Bold',sans-serif] text-[18px] text-[#101828]">
              {translations[currentLang].selectLanguage}
            </h3>
          </div>
          
          {/* Language Options */}
          <div className="px-6 py-2">
            <button
              onClick={() => {
                onSelect('en');
                onClose();
              }}
              className="w-full flex items-center justify-between py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors rounded-lg px-3 -mx-3"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">🇬🇧</div>
                <span className="font-['Arial:Regular',sans-serif] text-[16px] text-[#101828]">
                  {translations.en.english}
                </span>
              </div>
              {currentLang === 'en' && (
                <svg className="w-5 h-5 text-[#00289B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            
            <button
              onClick={() => {
                onSelect('vi');
                onClose();
              }}
              className="w-full flex items-center justify-between py-4 hover:bg-gray-50 transition-colors rounded-lg px-3 -mx-3"
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">🇻🇳</div>
                <span className="font-['Arial:Regular',sans-serif] text-[16px] text-[#101828]">
                  {translations.vi.vietnamese}
                </span>
              </div>
              {currentLang === 'vi' && (
                <svg className="w-5 h-5 text-[#00289B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          </div>
          
          {/* Bottom Spacing */}
          <div className="h-8" />
        </div>
      </div>
    </>
  );
}

export default function MobileCustomerAppPrototype() {
  const [language, setLanguage] = useState<Language>('en');
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Container12 lang={language} />
      <Container18 lang={language} onLanguageClick={() => setIsBottomSheetOpen(true)} />
      
      <LanguageBottomSheet
        isOpen={isBottomSheetOpen}
        onClose={() => setIsBottomSheetOpen(false)}
        onSelect={setLanguage}
        currentLang={language}
      />
    </div>
  );
}
