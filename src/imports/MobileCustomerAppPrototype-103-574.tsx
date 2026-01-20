import svgPaths from "./svg-4zok654ewf";
import imgImageCapitaOne from "figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png";
import React, { useState, useRef, useEffect } from 'react';
import { Check, X } from 'lucide-react';

function Label() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">Loại khách hàng</p>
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

function Button() {
  return (
    <div className="absolute bg-white h-[43.966px] left-[3.98px] rounded-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-[3.98px] w-[189.178px]" data-name="Button">
      <Icon />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[107.24px] not-italic text-[#00289b] text-[14px] text-center top-[9.98px] translate-x-[-50%] whitespace-pre">Cá nhân</p>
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

function Button1() {
  return (
    <div className="absolute h-[43.966px] left-[205.14px] rounded-[10px] top-[3.98px] w-[189.196px]" data-name="Button">
      <Icon1 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[106.57px] not-italic text-[#4a5565] text-[14px] text-center top-[9.98px] translate-x-[-50%] whitespace-pre">Doanh nghiệp</p>
    </div>
  );
}

function Container() {
  return (
    <div className="bg-[#f3f4f6] h-[51.93px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[83.913px] items-start relative shrink-0 w-full" data-name="Container">
      <Label />
      <Container />
    </div>
  );
}

function Label1() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">CCCD</p>
    </div>
  );
}

function PhoneInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[55.984px] left-0 rounded-[16px] top-0 w-[398.321px]" data-name="Phone Input">
      <div className="content-stretch flex items-center overflow-clip pl-[48px] pr-[16px] py-0 relative rounded-[inherit] size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#99a1af] text-[16px] whitespace-pre">Nhập số CCCD của bạn</p>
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

function Container3() {
  return (
    <div className="h-[55.984px] relative shrink-0 w-full" data-name="Container">
      <PhoneInput />
      <Container2 />
    </div>
  );
}

function AuthInput() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[83.967px] items-start left-0 top-0 w-[398.321px]" data-name="AuthInput">
      <Label1 />
      <Container3 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[16.001px] left-[3.98px] top-[91.95px] w-[394.339px]" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px] whitespace-pre">Sử dụng CCCD đã đăng ký trong hồ sơ PSS của bạn</p>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[107.95px] relative shrink-0 w-full" data-name="Container">
      <AuthInput />
      <Paragraph />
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

function Paragraph1() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px] whitespace-pre-wrap">Xác thực qua Email</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[38.992px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#4a5565] text-[12px] top-[-1.85px] w-[321px] whitespace-pre-wrap">Chúng tôi sẽ gửi mã xác thực đến email đã đăng ký trong hồ sơ PSS của bạn để đảm bảo an toàn.</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="flex-[1_0_0] h-[62.975px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="bg-[#eff6ff] h-[97.247px] relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#bedbff] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex gap-[11.982px] items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <Icon3 />
        <Container5 />
      </div>
    </div>
  );
}

function AuthButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-[#90533a] h-[55.984px] relative rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(144,83,58,0.2),0px_4px_6px_-4px_rgba(144,83,58,0.2)] shrink-0 w-full hover:bg-[#7d4733] transition-colors"
      data-name="AuthButton"
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-0 relative size-full">
          <p className="font-['Arial:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-pre">Tiếp tục</p>
        </div>
      </div>
    </button>
  );
}

function Container7() {
  return <div className="absolute border-[#d1d5dc] border-solid border-t-[1.153px] h-[1.153px] left-0 top-[25.41px] w-[398.321px]" data-name="Container" />;
}

function Text() {
  return (
    <div className="absolute bg-white content-stretch flex h-[20.001px] items-start left-[120.96px] px-[16px] py-0 top-[15.98px] w-[156.402px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px] whitespace-pre">Hoặc đăng nhập với</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[51.966px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Text />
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

function AuthButton1() {
  return (
    <div className="bg-white h-[55.984px] relative rounded-[16px] shrink-0 w-full" data-name="AuthButton">
      <div aria-hidden="true" className="absolute border-[#90533a] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon4 />
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-[213.47px] not-italic text-[#90533a] text-[16px] text-center top-[14.14px] translate-x-[-50%] whitespace-pre">Face ID / Touch ID</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex h-[20.758px] items-start left-[99.81px] top-[17.14px] w-[138.96px]" data-name="Text">
      <p className="font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#4a5565] text-[16px] text-center whitespace-pre">Chưa có tài khoản?</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute h-[24.001px] left-[238.77px] top-[15.98px] w-[59.732px]" data-name="Button">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-[30.5px] not-italic text-[#00289b] text-[16px] text-center top-[-1.85px] translate-x-[-50%] whitespace-pre">Đăng ký</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[39.983px] relative shrink-0 w-full" data-name="Container">
      <Text1 />
      <Button2 />
    </div>
  );
}

function Container10({ onContinueClick }: { onContinueClick: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[19.983px] h-[612.924px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container4 />
      <Container6 />
      <AuthButton onClick={onContinueClick} />
      <Container8 />
      <AuthButton1 />
      <Container9 />
    </div>
  );
}

function Container11({ onContinueClick }: { onContinueClick: () => void }) {
  return (
    <div className="bg-white h-[668.89px] relative rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pb-0 pt-[31.983px] px-[23.983px] relative size-full">
        <Container10 onContinueClick={onContinueClick} />
      </div>
    </div>
  );
}

function Container12({ onContinueClick }: { onContinueClick: () => void }) {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col h-[711.468px] items-start left-0 top-[299.89px] w-[446.287px]" data-name="Container">
      <Container11 onContinueClick={onContinueClick} />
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

function Heading1() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[89.787px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-1.85px] whitespace-pre">Đăng nhập</p>
      </div>
    </div>
  );
}

function Container14() {
  return <div className="h-0 shrink-0 w-[39.983px]" data-name="Container" />;
}

function Container15() {
  return (
    <div className="h-[71.949px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[23.983px] pr-[24.001px] py-0 relative size-full">
          <Button3 />
          <Heading1 />
          <Container14 />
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

function Heading() {
  return (
    <div className="absolute content-stretch flex h-[32.001px] items-start left-[23.98px] top-[135.95px] w-[398.321px]" data-name="Heading 1">
      <p className="flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[24px] text-center text-white whitespace-pre-wrap">Chào mừng trở lại</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[28.001px] left-[23.98px] top-[175.93px] w-[398.321px]" data-name="Paragraph">
      <p className="absolute font-['Georgia:Regular','Noto_Sans:Regular',sans-serif] leading-[28px] left-[199.8px] text-[18px] text-[rgba(255,255,255,0.9)] text-center top-[-0.54px] translate-x-[-50%] whitespace-pre" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
        Đăng nhập vào tài khoản
      </p>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[251.919px] relative shrink-0 w-full" data-name="Container">
      <ImageCapitaOne />
      <Heading />
      <Paragraph3 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute content-stretch flex flex-col h-[323.868px] items-start left-0 top-0 w-[446.287px]" data-name="Container">
      <Container15 />
      <Container16 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute bg-gradient-to-b from-[#00289b] h-[323.868px] left-0 to-[#00289b] top-0 via-1/2 w-[446.287px]" data-name="Container">
      <Container13 />
      <Container17 />
    </div>
  );
}

// Terms Consent Modal Component
function ConsentModal({ 
  isOpen, 
  onClose, 
  onAgree 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  onAgree: () => void;
}) {
  const [hasReadToEnd, setHasReadToEnd] = useState(false);
  const [isAgreed, setIsAgreed] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setHasReadToEnd(false);
      setIsAgreed(false);
    }
  }, [isOpen]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const element = e.currentTarget;
    const scrolledToBottom = Math.abs(
      element.scrollHeight - element.scrollTop - element.clientHeight
    ) < 10;
    
    if (scrolledToBottom && !hasReadToEnd) {
      setHasReadToEnd(true);
    }
  };

  const handleAgree = () => {
    if (isAgreed) {
      onAgree();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-[24px] shadow-[0px_20px_50px_rgba(0,0,0,0.3)] max-w-md w-full max-h-[85vh] flex flex-col animate-slideUp">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
            <h2 className="font-['Arial:Bold',sans-serif] text-[20px] text-[#101828]">
              Đồng ý & Điều khoản
            </h2>
            <button
              onClick={onClose}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-6 py-4"
          >
            <div className="space-y-4 text-[#4a5565] font-['Arial:Regular',sans-serif] text-[14px] leading-[22px]">
              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  1. Thu thập và sử dụng dữ liệu cá nhân
                </h3>
                <p>
                  CapitaLand cam kết bảo vệ quyền riêng tư của bạn. Chúng tôi thu thập thông tin cá nhân của bạn bao gồm họ tên, 
                  số CCCD, địa chỉ email, số điện thoại và thông tin liên quan đến hợp đồng mua bán bất động sản. 
                  Thông tin này được sử dụng để:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Xác thực danh tính và bảo mật tài khoản</li>
                  <li>Quản lý hợp đồng và thanh toán</li>
                  <li>Cung cấp dịch vụ chăm sóc khách hàng</li>
                  <li>Gửi thông báo quan trọng về dự án và giao dịch</li>
                </ul>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  2. Chia sẻ thông tin với bên thứ ba
                </h3>
                <p>
                  CapitaLand có thể chia sẻ thông tin của bạn với các đối tác đáng tin cậy bao gồm:
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Hệ thống PSS (Property Sales System) để quản lý hồ sơ khách hàng</li>
                  <li>Kyta cho dịch vụ ký điện tử hợp đồng</li>
                  <li>Đối tác thanh toán để xử lý giao dịch tài chính</li>
                  <li>Cơ quan pháp luật khi có yêu cầu hợp pháp</li>
                </ul>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  3. Bảo mật thông tin
                </h3>
                <p>
                  Chúng tôi áp dụng các biện pháp bảo mật tiên tiến bao gồm mã hóa dữ liệu, xác thực đa yếu tố (OTP qua email), 
                  và kiểm soát truy cập nghiêm ngặt. Tất cả thông tin nhạy cảm được lưu trữ trên máy chủ an toàn tuân thủ các 
                  tiêu chuẩn bảo mật quốc tế.
                </p>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  4. Quyền của khách hàng
                </h3>
                <p>Bạn có quyền:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>Truy cập và xem thông tin cá nhân của mình</li>
                  <li>Yêu cầu chỉnh sửa hoặc cập nhật thông tin không chính xác</li>
                  <li>Yêu cầu xóa dữ liệu (trừ trường hợp cần thiết cho hợp đồng)</li>
                  <li>Rút lại sự đồng ý bất kỳ lúc nào</li>
                  <li>Khiếu nại với cơ quan chức năng về việc xử lý dữ liệu</li>
                </ul>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  5. Lưu trữ dữ liệu
                </h3>
                <p>
                  Thông tin của bạn sẽ được lưu trữ trong suốt thời gian hợp đồng có hiệu lực và ít nhất 10 năm sau khi 
                  hoàn thành giao dịch theo quy định pháp luật Việt Nam. Sau thời gian này, dữ liệu sẽ được xóa an toàn 
                  hoặc ẩn danh hóa.
                </p>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  6. Cookies và công nghệ theo dõi
                </h3>
                <p>
                  Ứng dụng có thể sử dụng cookies và công nghệ tương tự để cải thiện trải nghiệm người dùng, phân tích 
                  hành vi và cung cấp nội dung phù hợp. Bạn có thể quản lý cookies trong cài đặt ứng dụng.
                </p>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  7. Thay đổi chính sách
                </h3>
                <p>
                  CapitaLand có quyền cập nhật chính sách bảo mật này. Mọi thay đổi quan trọng sẽ được thông báo qua 
                  email hoặc thông báo trong ứng dụng. Việc tiếp tục sử dụng dịch vụ sau khi có thay đổi đồng nghĩa 
                  với việc bạn chấp nhận các điều khoản mới.
                </p>
              </div>

              <div>
                <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-2">
                  8. Liên hệ
                </h3>
                <p>
                  Nếu bạn có bất kỳ câu hỏi nào về chính sách này hoặc muốn thực hiện quyền của mình, vui lòng liên hệ:
                </p>
                <div className="mt-2 space-y-1">
                  <p><strong>Email:</strong> privacy@capitaland.com.vn</p>
                  <p><strong>Hotline:</strong> 1900 xxxx</p>
                  <p><strong>Địa chỉ:</strong> Tầng 18, Toà nhà CapitaLand, Quận 1, TP.HCM</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#101828]">
                  Bằng việc đồng ý với các điều khoản này, bạn xác nhận rằng bạn đã đọc, hiểu và chấp nhận 
                  toàn bộ nội dung chính sách bảo mật và điều khoản sử dụng dịch vụ của CapitaLand.
                </p>
              </div>
            </div>

            {/* Read to End Acknowledgement */}
            {!hasReadToEnd && (
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <button
                  onClick={() => setHasReadToEnd(true)}
                  className="w-full text-left font-['Arial:Regular',sans-serif] text-[13px] text-[#00289B] hover:underline"
                >
                  ✓ Tôi đã đọc đến cuối tài liệu
                </button>
              </div>
            )}
          </div>

          {/* Footer with Checkbox and Buttons */}
          <div className="px-6 py-4 border-t border-gray-200 space-y-4">
            {/* Scroll Hint */}
            {!hasReadToEnd && (
              <p className="text-[12px] text-[#90533A] font-['Arial:Regular',sans-serif] text-center">
                Vui lòng cuộn xuống cuối trang để bật nút đồng ý
              </p>
            )}

            {/* Checkbox */}
            <label className="flex items-start gap-3 cursor-pointer">
              <div className="relative flex-shrink-0">
                <input
                  type="checkbox"
                  checked={isAgreed}
                  onChange={(e) => setIsAgreed(e.target.checked)}
                  disabled={!hasReadToEnd}
                  className="sr-only peer"
                />
                <div className={`
                  w-5 h-5 border-2 rounded flex items-center justify-center transition-all
                  ${hasReadToEnd ? 'border-[#00289B] cursor-pointer' : 'border-gray-300 bg-gray-100 cursor-not-allowed'}
                  ${isAgreed ? 'bg-[#00289B]' : 'bg-white'}
                `}>
                  {isAgreed && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
              </div>
              <span className={`
                font-['Arial:Regular',sans-serif] text-[14px] leading-[20px]
                ${hasReadToEnd ? 'text-[#101828]' : 'text-gray-400'}
              `}>
                Tôi đồng ý với các điều khoản và cho phép chia sẻ thông tin của tôi
              </span>
            </label>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 h-[48px] bg-white border-2 border-gray-300 rounded-[16px] font-['Arial:Bold',sans-serif] text-[16px] text-[#4a5565] hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleAgree}
                disabled={!isAgreed}
                className={`
                  flex-1 h-[48px] rounded-[16px] font-['Arial:Bold',sans-serif] text-[16px] text-white transition-all
                  ${isAgreed 
                    ? 'bg-[#90533a] hover:bg-[#7d4733] shadow-[0px_10px_15px_-3px_rgba(144,83,58,0.2)]' 
                    : 'bg-gray-300 cursor-not-allowed'
                  }
                `}
              >
                Đồng ý & Gửi mã
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Success Toast Component
function SuccessToast({ isVisible, onClose }: { isVisible: boolean; onClose: () => void }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] animate-slideDown">
      <div className="bg-[#10b981] text-white px-6 py-3 rounded-[16px] shadow-[0px_10px_30px_rgba(0,0,0,0.2)] flex items-center gap-3">
        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <Check className="w-4 h-4 text-[#10b981]" />
        </div>
        <p className="font-['Arial:Bold',sans-serif] text-[14px]">
          Mã xác thực đã được gửi đến email của bạn
        </p>
      </div>
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleContinueClick = () => {
    setIsModalOpen(true);
  };

  const handleAgree = () => {
    setIsModalOpen(false);
    setShowToast(true);
    // Here you would navigate to the verify code screen
    // For now, just show the toast
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Container12 onContinueClick={handleContinueClick} />
      <Container18 />
      
      <ConsentModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAgree={handleAgree}
      />
      
      <SuccessToast
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
