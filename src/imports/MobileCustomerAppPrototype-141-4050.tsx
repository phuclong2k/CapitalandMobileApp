import svgPaths from "./svg-1uegcl2mb6";
import imgImageCapitaOne from "figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png";

function Label() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px]">Loại khách hàng</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[67.73px] size-[15.983px] top-[13.98px]" data-name="Icon">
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
    <div className="absolute bg-white h-[43.966px] left-[3.98px] rounded-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] top-[3.98px] w-[211.089px]" data-name="Button">
      <Icon />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[118.2px] not-italic text-[#00289b] text-[14px] text-center top-[9.98px] translate-x-[-50%]">Cá nhân</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[48.56px] size-[15.983px] top-[13.98px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g clipPath="url(#clip0_140_3415)" id="Icon">
          <path d={svgPaths.pe925d00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p6138d00} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p3f6f8fe5} id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M6.65941 3.99565H9.32317" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M6.65941 6.65941H9.32317" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M6.65941 9.32317H9.32317" id="Vector_6" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M6.65941 11.9869H9.32317" id="Vector_7" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
        <defs>
          <clipPath id="clip0_140_3415">
            <rect fill="white" height="15.9826" width="15.9826" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute h-[43.966px] left-[227.05px] rounded-[10px] top-[3.98px] w-[211.107px]" data-name="Button">
      <Icon1 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[117.53px] not-italic text-[#4a5565] text-[14px] text-center top-[9.98px] translate-x-[-50%]">Doanh nghiệp</p>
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
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px]">CCCD</p>
    </div>
  );
}

function PhoneInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[55.984px] left-0 rounded-[16px] top-0 w-[442.143px]" data-name="Phone Input">
      <div className="content-stretch flex items-center overflow-clip pl-[48px] pr-[16px] py-0 relative rounded-[inherit] size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#99a1af] text-[16px]">Nhập số CCCD của bạn</p>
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
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[83.967px] items-start left-0 top-0 w-[442.143px]" data-name="AuthInput">
      <Label1 />
      <Container3 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[16.001px] left-[3.98px] top-[91.95px] w-[438.161px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Sử dụng CCCD đã đăng ký trong hồ sơ PSS của bạn</p>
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
        <g clipPath="url(#clip0_140_3411)" id="Icon">
          <path d={svgPaths.p354afc0} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p2321f700} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_140_3411">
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
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#101828] text-[14px]">Xác thực qua Email</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[38.992px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[19.5px] left-0 not-italic text-[#4a5565] text-[12px] top-[-1.85px] w-[359px]">Chúng tôi sẽ gửi mã xác thực đến email đã đăng ký trong hồ sơ PSS của bạn để đảm bảo an toàn.</p>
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

function AuthButton() {
  return (
    <div className="bg-[#90533a] h-[55.984px] opacity-50 relative rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(144,83,58,0.2),0px_4px_6px_-4px_rgba(144,83,58,0.2)] shrink-0 w-full" data-name="AuthButton">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-0 relative size-full">
          <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white">Tiếp tục</p>
        </div>
      </div>
    </div>
  );
}

function Container7() {
  return <div className="absolute border-[#d1d5dc] border-solid border-t-[1.153px] h-[1.153px] left-0 top-[25.41px] w-[442.143px]" data-name="Container" />;
}

function Text() {
  return (
    <div className="absolute bg-white content-stretch flex h-[20.001px] items-start left-[142.87px] px-[16px] py-0 top-[15.98px] w-[156.402px]" data-name="Text">
      <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#6a7282] text-[14px]">Hoặc đăng nhập với</p>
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
    <div className="absolute left-[141.41px] size-[19.983px] top-[18px]" data-name="Icon">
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
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-[235.38px] not-italic text-[#90533a] text-[16px] text-center top-[14.14px] translate-x-[-50%]">Face ID / Touch ID</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex h-[20.758px] items-start left-[121.72px] top-[17.14px] w-[138.96px]" data-name="Text">
      <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[#4a5565] text-[16px] text-center">Chưa có tài khoản?</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute h-[24.001px] left-[260.68px] top-[15.98px] w-[59.732px]" data-name="Button">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-[30.5px] not-italic text-[#00289b] text-[16px] text-center top-[-1.85px] translate-x-[-50%]">Đăng ký</p>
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

function Container10() {
  return (
    <div className="content-stretch flex flex-col gap-[19.983px] h-[612.924px] items-start relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container4 />
      <Container6 />
      <AuthButton />
      <Container8 />
      <AuthButton1 />
      <Container9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[668.89px] items-start left-0 pb-0 pt-[31.983px] px-[23.983px] rounded-tl-[24px] rounded-tr-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[299.89px] w-[490.109px]" data-name="Container">
      <Container10 />
    </div>
  );
}

function Container12() {
  return <div className="absolute h-[323.868px] left-0 top-0 w-[490.109px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 490.11 323.87\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(0 -58.745 -58.745 0 490.11 0)\\\'><stop stop-color=\\\'rgba(255,255,255,0.08)\\\' offset=\\\'0\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.5\\\'/></radialGradient></defs></svg>')" }} />;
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
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-1.85px]">Đăng nhập</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#90533a] h-[31.965px] relative rounded-[38694900px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 w-[62.453px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[30.98px] not-italic text-[14px] text-center text-white top-[3.98px] translate-x-[-50%]">🇻🇳 VN</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[31.965px] relative rounded-[38694900px] shrink-0 w-[59.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[29.98px] not-italic text-[#364153] text-[14px] text-center top-[3.98px] translate-x-[-50%]">🇬🇧 EN</p>
      </div>
    </div>
  );
}

function LanguageToggle() {
  return (
    <div className="bg-[#f3f4f6] h-[39.929px] relative rounded-[38694900px] shrink-0 w-[138.384px]" data-name="LanguageToggle">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.982px] items-center pl-[3.982px] pr-0 py-0 relative size-full">
        <Button4 />
        <Button5 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[71.949px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[23.983px] py-0 relative size-full">
          <Button3 />
          <Heading1 />
          <LanguageToggle />
        </div>
      </div>
    </div>
  );
}

function ImageCapitaOne() {
  return (
    <div className="absolute h-[63.984px] left-[178.64px] top-[47.98px] w-[132.816px]" data-name="Image (CapitaOne)">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageCapitaOne} />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute content-stretch flex h-[32.001px] items-start left-[23.98px] top-[135.95px] w-[442.143px]" data-name="Heading 1">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[24px] text-center text-white">Chào mừng trở lại</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[28.001px] left-[23.98px] top-[175.93px] w-[442.143px]" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Georgia:Regular','Noto_Sans:Regular',sans-serif] leading-[28px] left-[221.71px] text-[18px] text-[rgba(255,255,255,0.9)] text-center top-[-0.54px] translate-x-[-50%]" style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100, 'wght' 400" }}>
        Đăng nhập vào tài khoản
      </p>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[251.919px] relative shrink-0 w-full" data-name="Container">
      <ImageCapitaOne />
      <Heading />
      <Paragraph3 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col h-[323.868px] items-start left-0 top-0 w-[490.109px]" data-name="Container">
      <Container13 />
      <Container14 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-gradient-to-b from-[#00289b] h-[323.868px] left-0 to-[#00289b] top-0 via-1/2 via-[#0039c7] w-[490.109px]" data-name="Container">
      <Container12 />
      <Container15 />
    </div>
  );
}

function LoginV2Screen() {
  return (
    <div className="bg-white h-[968.775px] relative shrink-0 w-full" data-name="LoginV2Screen">
      <Container11 />
      <Container16 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-[#e8e8e6] content-stretch flex flex-col items-start relative size-full" data-name="Mobile Customer App Prototype">
      <LoginV2Screen />
    </div>
  );
}