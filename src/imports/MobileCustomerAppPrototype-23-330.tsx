import svgPaths from "./svg-4xv50pskjb";

function Container() {
  return <div className="absolute bg-[#d1d5dc] h-[5.982px] left-[196.09px] rounded-[3.84629e+07px] top-[15.99px] w-[47.983px]" data-name="Container" />;
}

function Label() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start relative shrink-0 w-full" data-name="Label">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[14px]">Phone Number</p>
    </div>
  );
}

function PhoneInput() {
  return (
    <div className="absolute bg-[#f9fafb] h-[55.989px] left-0 rounded-[16px] top-0 w-[392.208px]" data-name="Phone Input">
      <div className="content-stretch flex items-center overflow-clip pl-[48px] pr-[16px] py-0 relative rounded-[inherit] size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#99a1af] text-[16px] text-nowrap">0912 345 678</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3226 18.3226">
            <path d={svgPaths.pfc41000} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[15.99px] size-[19.988px] top-[18px]" data-name="Container">
      <Icon />
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[55.989px] relative shrink-0 w-full" data-name="Container">
      <PhoneInput />
      <Container1 />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#4a5565] text-[14px]">Enter your Vietnamese mobile number (10 digits)</p>
    </div>
  );
}

function AuthInput() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.988px] h-[111.978px] items-start left-0 top-0 w-[392.208px]" data-name="AuthInput2">
      <Label />
      <Container2 />
      <Paragraph />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_23_334)" id="Icon">
          <path d={svgPaths.p2fcf35c0} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_23_334">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[14px]">Your Privacy Matters</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[58.46px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[19.5px] left-0 text-[#4a5565] text-[12px] top-[-1.85px] w-[317px]">We only use your phone number to verify your identity and provide you with project information. Your data is protected according to our privacy policy.</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[82.461px] relative shrink-0 w-[325.956px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex gap-[11.982px] h-[116.742px] items-start left-0 pb-[1.146px] pl-[17.14px] pr-[1.146px] pt-[17.14px] rounded-[16px] top-[135.96px] w-[392.208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#bedbff] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <Icon1 />
      <Container3 />
    </div>
  );
}

function AuthButton() {
  return (
    <div className="absolute bg-[#00289b] content-stretch flex h-[55.989px] items-center justify-center left-0 opacity-50 px-[24px] py-0 rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,40,155,0.2),0px_4px_6px_-4px_rgba(0,40,155,0.2)] top-[276.68px] w-[392.208px]" data-name="AuthButton3">
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[16px] text-center text-nowrap text-white">Continue</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute content-stretch flex h-[20.006px] items-start left-[141.23px] top-[366.94px] w-[109.757px]" data-name="Button">
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#00289b] text-[14px] text-center text-nowrap">Back to Welcome</p>
    </div>
  );
}

function VisitorPhoneV2Screen() {
  return (
    <div className="absolute h-[388.626px] left-[23.98px] top-[45.96px] w-[392.208px]" data-name="VisitorPhoneV2Screen">
      <AuthInput />
      <Container4 />
      <AuthButton />
      <Button />
    </div>
  );
}

function BottomSheet() {
  return (
    <div className="bg-white h-[466.573px] relative rounded-tl-[32px] rounded-tr-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="BottomSheet">
      <Container />
      <VisitorPhoneV2Screen />
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col h-[616.127px] items-start left-0 pb-0 pt-[-31.988px] px-0 top-[339.87px] w-[440.173px]" data-name="Container">
      <BottomSheet />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2cf85a70} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M15.8241 9.99415H4.16423" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[14px] shrink-0 size-[39.995px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-[111.548px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[18px] text-nowrap text-white top-[-1.85px]">Visitor Access</p>
      </div>
    </div>
  );
}

function Container6() {
  return <div className="h-0 shrink-0 w-[39.995px]" data-name="Container" />;
}

function VisitorPhoneV2Screen1() {
  return (
    <div className="h-[71.983px] relative shrink-0 w-full" data-name="VisitorPhoneV2Screen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[23.982px] py-0 relative size-full">
          <Button1 />
          <Heading1 />
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[39.995px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.9945 39.9945">
        <g id="Icon">
          <path d={svgPaths.p22f98700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33288" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center left-[180.09px] pl-0 pr-[0.018px] py-0 rounded-[24px] size-[79.989px] top-[47.98px]" data-name="Container">
      <Icon3 />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[31.988px] left-[23.98px] top-[151.95px] w-[392.208px]" data-name="Heading 1">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[32px] left-[196.47px] text-[24px] text-center text-nowrap text-white top-[-3.15px] translate-x-[-50%]">Enter Your Phone Number</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[23.982px] items-start left-[23.98px] top-[195.92px] w-[392.208px]" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] text-center">{`We'll send you a verification code`}</p>
    </div>
  );
}

function VisitorPhoneV2Screen2() {
  return (
    <div className="h-[267.89px] relative shrink-0 w-full" data-name="VisitorPhoneV2Screen">
      <Container7 />
      <Heading />
      <Paragraph3 />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="absolute bg-gradient-to-b content-stretch flex flex-col from-[#00289b] h-[339.873px] items-start left-0 to-[#00289b] top-0 via-1/2 w-[440.173px]" data-name="HeroSection">
      <VisitorPhoneV2Screen1 />
      <VisitorPhoneV2Screen2 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Container5 />
      <HeroSection />
    </div>
  );
}