import svgPaths from "./svg-8i8j72ur6m";

function Container() {
  return (
    <div className="bg-gradient-to-b from-[#2d3648] relative rounded-[3.84629e+07px] shrink-0 size-[63.995px] to-[#3d4758]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[32px] relative shrink-0 text-[24px] text-nowrap text-white">N</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute content-stretch flex h-[27.994px] items-start left-0 top-0 w-[260.744px]" data-name="Heading 2">
      <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[28px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[20px]">Nguyen Van An</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[11.98px] size-[15.994px] top-[6px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9942 15.9942">
        <g clipPath="url(#clip0_36_2000)" id="Icon">
          <path d={svgPaths.p25a544e0} id="Vector" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
          <path d={svgPaths.p73e7200} id="Vector_2" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
        </g>
        <defs>
          <clipPath id="clip0_36_2000">
            <rect fill="white" height="15.9942" width="15.9942" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[20.006px] left-[35.96px] top-[3.99px] w-[87.888px]" data-name="Text">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#7b3306] text-[14px] top-[-2px] w-[88px]">Gold Member</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-[#fef3c6] h-[27.994px] left-0 rounded-[3.84629e+07px] top-[31.99px] w-[135.835px]" data-name="Container">
      <Icon />
      <Text />
    </div>
  );
}

function Container2() {
  return (
    <div className="basis-0 grow h-[60.771px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Heading1 />
        <Container1 />
      </div>
    </div>
  );
}

function AccountScreen() {
  return (
    <div className="h-[63.995px] relative shrink-0 w-full" data-name="AccountScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[15.994px] items-center relative size-full">
          <Container />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-0 size-[15.994px] top-[2.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9942 15.9942">
        <g clipPath="url(#clip0_36_2026)" id="Icon">
          <path d={svgPaths.p1eeb5800} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
          <path d={svgPaths.p1ae9b700} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
        </g>
        <defs>
          <clipPath id="clip0_36_2026">
            <rect fill="white" height="15.9942" width="15.9942" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Container">
      <Icon1 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[23.98px] text-[#4a5565] text-[14px] text-nowrap top-[-2px]">nguyen.van.an@email.com</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-0 size-[15.994px] top-[2.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9942 15.9942">
        <g clipPath="url(#clip0_36_1983)" id="Icon">
          <path d={svgPaths.p27731330} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
        </g>
        <defs>
          <clipPath id="clip0_36_1983">
            <rect fill="white" height="15.9942" width="15.9942" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Container">
      <Icon2 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[23.98px] text-[#4a5565] text-[14px] text-nowrap top-[-2px]">+84 912 345 678</p>
    </div>
  );
}

function AccountScreen1() {
  return (
    <div className="content-stretch flex flex-col gap-[7.988px] h-[65.141px] items-start pb-0 pt-[17.141px] px-0 relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Container3 />
      <Container4 />
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[15.994px] h-[179.411px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[85.06px] w-[375.014px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <AccountScreen />
      <AccountScreen1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex items-start px-[8px] py-0 relative size-full">
        <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px] tracking-[0.35px] uppercase">Security</p>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2004)" id="Icon">
          <path d={svgPaths.p2e16d40} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.pe9cd100} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2004">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[124.318px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Change Password</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[156.289px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon3 />
        <Text1 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen2() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container5 />
          <Icon4 />
        </div>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2023)" id="Icon">
          <path d={svgPaths.p2fcf35c0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2023">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[127.99px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Biometric Settings</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[159.96px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon5 />
        <Text2 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[49.308px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#6a7282] text-[14px] text-center text-nowrap">Enabled</p>
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[77.285px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.988px] items-center relative size-full">
        <Text3 />
        <Icon6 />
      </div>
    </div>
  );
}

function AccountScreen3() {
  return (
    <div className="h-[55.971px] relative shrink-0 w-full" data-name="AccountScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[15.994px] py-0 relative size-full">
          <Container6 />
          <Container7 />
        </div>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white h-[115.381px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <AccountScreen2 />
        <AccountScreen3 />
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[147.369px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading2 />
      <Card1 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex items-start px-[8px] py-0 relative size-full">
        <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px] tracking-[0.35px] uppercase">{`Legal & Privacy`}</p>
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2014)" id="Icon">
          <path d={svgPaths.p31c5b0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p15c578d0} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M8.32846 7.49562H6.66277" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 10.827H6.66277" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 14.1584H6.66277" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2014">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[159.1px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Personal Data Consent</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[191.071px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon7 />
        <Text4 />
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[51.26px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#00a63e] text-[14px] text-center text-nowrap">Granted</p>
      </div>
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[79.237px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.988px] items-center relative size-full">
        <Text5 />
        <Icon8 />
      </div>
    </div>
  );
}

function AccountScreen4() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container9 />
          <Container10 />
        </div>
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2014)" id="Icon">
          <path d={svgPaths.p31c5b0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p15c578d0} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M8.32846 7.49562H6.66277" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 10.827H6.66277" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 14.1584H6.66277" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2014">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[138.969px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">{`Terms & Conditions`}</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[170.939px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon9 />
        <Text6 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen5() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container11 />
          <Icon10 />
        </div>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2014)" id="Icon">
          <path d={svgPaths.p31c5b0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p15c578d0} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M8.32846 7.49562H6.66277" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 10.827H6.66277" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M13.3255 14.1584H6.66277" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2014">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[94.3px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Privacy Policy</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[126.27px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon11 />
        <Text7 />
      </div>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen6() {
  return (
    <div className="h-[55.971px] relative shrink-0 w-full" data-name="AccountScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[15.994px] py-0 relative size-full">
          <Container12 />
          <Icon12 />
        </div>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white h-[172.498px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <AccountScreen4 />
        <AccountScreen5 />
        <AccountScreen6 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[204.486px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading3 />
      <Card2 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex items-start px-[8px] py-0 relative size-full">
        <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px] tracking-[0.35px] uppercase">Support</p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_1993)" id="Icon">
          <path d={svgPaths.p1d319600} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p1028d400} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M9.99415 14.1584H10.0025" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_1993">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[141.62px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">{`Help Center & FAQs`}</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[173.59px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon13 />
        <Text8 />
      </div>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen7() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container14 />
          <Icon14 />
        </div>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2011)" id="Icon">
          <path d={svgPaths.p207c6000} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2011">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[115.757px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Contact Support</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[147.727px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon15 />
        <Text9 />
      </div>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen8() {
  return (
    <div className="h-[55.971px] relative shrink-0 w-full" data-name="AccountScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[15.994px] py-0 relative size-full">
          <Container15 />
          <Icon16 />
        </div>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white h-[115.381px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <AccountScreen7 />
        <AccountScreen8 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[147.369px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Card3 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Heading 3">
      <div className="content-stretch flex items-start px-[8px] py-0 relative size-full">
        <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px] tracking-[0.35px] uppercase">Development</p>
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_1986)" id="Icon">
          <path d={svgPaths.p42cae00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p258c4a80} fill="var(--fill-0, #4A5565)" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p156380f0} fill="var(--fill-0, #4A5565)" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p3925db00} fill="var(--fill-0, #4A5565)" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p34f01200} fill="var(--fill-0, #4A5565)" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_1986">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[103.183px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Design System</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[135.154px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon17 />
        <Text10 />
      </div>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen9() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container17 />
          <Icon18 />
        </div>
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2004)" id="Icon">
          <path d={svgPaths.p2e16d40} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.pe9cd100} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2004">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[141.405px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">Auth Design System</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[173.375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon19 />
        <Text11 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function AccountScreen10() {
  return (
    <div className="h-[57.117px] relative shrink-0 w-full" data-name="AccountScreen">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[1.146px] pt-0 px-[15.994px] relative size-full">
          <Container18 />
          <Icon20 />
        </div>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_1986)" id="Icon">
          <path d={svgPaths.p42cae00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p258c4a80} fill="var(--fill-0, #4A5565)" id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p156380f0} fill="var(--fill-0, #4A5565)" id="Vector_3" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p3925db00} fill="var(--fill-0, #4A5565)" id="Vector_4" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p34f01200} fill="var(--fill-0, #4A5565)" id="Vector_5" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_1986">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[179.411px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-center text-nowrap">UI Refresh Design System</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[211.382px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-center relative size-full">
        <Icon21 />
        <Text12 />
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="bg-[#dcfce7] h-[23.982px] relative rounded-[3.84629e+07px] shrink-0 w-[62.974px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[30.99px] text-[#008236] text-[12px] text-center text-nowrap top-[1.85px] translate-x-[-50%]">Updated</p>
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[90.95px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.988px] items-center relative size-full">
        <Text13 />
        <Icon22 />
      </div>
    </div>
  );
}

function AccountScreen11() {
  return (
    <div className="h-[55.971px] relative shrink-0 w-full" data-name="AccountScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[15.994px] py-0 relative size-full">
          <Container19 />
          <Container20 />
        </div>
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white h-[172.498px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <AccountScreen9 />
        <AccountScreen10 />
        <AccountScreen11 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[204.486px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading5 />
      <Card4 />
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[29.17%_12.5%_29.17%_66.67%]" data-name="Vector">
        <div className="absolute inset-[-10%_-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.82992 9.99415">
            <path d={svgPaths.pc254420} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[37.5%] right-[12.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6598 1.66569">
            <path d="M10.827 0.832846H0.832846" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_62.5%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66277 16.6569">
            <path d={svgPaths.pbb00c60} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[147.67px] size-[19.988px] top-[13.97px]" data-name="Text">
      <Icon23 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff1e28] h-[47.947px] relative rounded-[14px] shrink-0 w-full" data-name="Button">
      <Text14 />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[24px] left-[202.15px] text-[16px] text-center text-nowrap text-white top-[8.98px] translate-x-[-50%]">Logout</p>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px] text-center">Capital Resident v1.0.0</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[23.982px] h-[915.558px] items-start left-0 px-[23.982px] py-0 top-[288.45px] w-[422.978px]" data-name="Container">
      <Container8 />
      <Container13 />
      <Container16 />
      <Container21 />
      <Button />
      <Container22 />
    </div>
  );
}

function AccountScreen12() {
  return (
    <div className="bg-[#f9fafb] h-[1204.009px] relative shrink-0 w-full" data-name="AccountScreen">
      <Card />
      <Container23 />
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1204.009px] items-start left-0 top-0 w-[422.978px]" data-name="App">
      <AccountScreen12 />
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[20.83%] left-[20.83%] right-1/2 top-[20.83%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49562 13.3255">
            <path d={svgPaths.p6773d40} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3255 1.66569">
            <path d="M12.4927 0.832846H0.832846" id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[35.965px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[7.988px] px-[7.988px] relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-[67.272px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">Account</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[35.965px] items-center pl-[-7.988px] pr-0 py-0 relative shrink-0 w-full" data-name="Container">
      <Button1 />
      <Heading />
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[61.075px] items-start left-0 pb-[1.146px] pt-[11.982px] px-[15.994px] top-0 w-[422.978px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[0px_0px_1.146px] border-solid inset-0 pointer-events-none" />
      <Container24 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <App />
      <TopBar />
    </div>
  );
}