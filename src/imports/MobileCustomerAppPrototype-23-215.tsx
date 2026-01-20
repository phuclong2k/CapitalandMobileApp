import svgPaths from "./svg-em12t3la48";
import imgWelcomeV2Screen from "figma:asset/a45631757f84c0457d450140c170de7dcb2d83cf.png";

function Container() {
  return <div className="absolute bg-[#d1d5dc] h-[5.982px] left-[187.49px] rounded-[3.84629e+07px] top-[15.99px] w-[47.983px]" data-name="Container" />;
}

function Heading() {
  return (
    <div className="h-[72.001px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Reddit_Sans:Bold',sans-serif] font-bold leading-[36px] left-[187.64px] text-[#101828] text-[30px] text-center top-[-1.29px] translate-x-[-50%] w-[268px]">Welcome to Capital Resident</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Tinos:Regular',sans-serif] leading-[28px] left-[187.67px] not-italic text-[#4a5565] text-[20px] text-center text-nowrap top-[-0.71px] translate-x-[-50%]">Your premium living companion</p>
    </div>
  );
}

function WelcomeV2Screen() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[111.978px] items-start relative shrink-0 w-full" data-name="WelcomeV2Screen">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[27.994px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.6627 18.6615">
            <path d={svgPaths.p10690600} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33146 9.33146">
            <path d={svgPaths.p1ca4f3f0} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[16px] shrink-0 size-[55.989px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Container1 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">Continue as Visitor</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#4a5565] text-[14px] top-[-1.85px] w-[225px]">Enter your phone number to browse projects and request consultations</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="basis-0 grow h-[77.482px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Heading1 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function ActionCard() {
  return (
    <div className="bg-white h-[127.739px] relative rounded-[24px] shrink-0 w-full" data-name="ActionCard">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex gap-[15.994px] items-start pb-[1.146px] pt-[25.128px] px-[25.128px] relative size-full">
        <Container2 />
        <Container3 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[27.994px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.6615 25.6615">
            <path d={svgPaths.p1a355700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33146 9.33146">
            <path d={svgPaths.p1ca4f3f0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_29.17%_13.91%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-27.31%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9972 6.60434">
            <path d={svgPaths.p155d8300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="bg-gradient-to-b from-[#00289b] relative rounded-[16px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] shrink-0 size-[55.989px] to-[#001f7a]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Container4 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">Login / Register</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#4a5565] text-[14px] top-[-1.85px] w-[218px]">For SPA customers – Access your contracts and payment information</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="basis-0 grow h-[77.482px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Heading2 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function ActionCard1() {
  return (
    <div className="h-[127.739px] relative rounded-[24px] shrink-0 w-full" data-name="ActionCard" style={{ backgroundImage: "linear-gradient(161.19deg, rgba(0, 40, 155, 0.08) 0%, rgba(0, 40, 155, 0.03) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[#00289b] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex gap-[15.994px] items-start pb-[1.146px] pt-[25.128px] px-[25.128px] relative size-full">
        <Container5 />
        <Container6 />
      </div>
    </div>
  );
}

function WelcomeV2Screen1() {
  return (
    <div className="content-stretch flex flex-col gap-[15.994px] h-[271.472px] items-start relative shrink-0 w-full" data-name="WelcomeV2Screen">
      <ActionCard />
      <ActionCard1 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[18.341px] items-start left-[22.32px] top-[1.15px] w-[36.377px]" data-name="Text">
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[22.75px] relative shrink-0 text-[#00289b] text-[14px] text-center text-nowrap">Note:</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <Text />
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[22.75px] left-[188.69px] text-[#101828] text-[14px] text-center top-[-1.85px] translate-x-[-50%] w-[260px]">Only customers who have completed SPA signing can register an account</p>
    </div>
  );
}

function WelcomeV2Screen2() {
  return (
    <div className="bg-[rgba(0,40,155,0.08)] h-[79.774px] relative rounded-[16px] shrink-0 w-full" data-name="WelcomeV2Screen">
      <div aria-hidden="true" className="absolute border-[1.146px] border-[rgba(0,40,155,0.2)] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col items-start pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] relative size-full">
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[31.988px] h-[551.183px] items-start left-0 px-[23.982px] py-0 top-[45.96px] w-[422.978px]" data-name="Container">
      <WelcomeV2Screen />
      <WelcomeV2Screen1 />
      <WelcomeV2Screen2 />
    </div>
  );
}

function BottomSheet() {
  return (
    <div className="bg-white h-[597.142px] relative rounded-tl-[32px] rounded-tr-[32px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="BottomSheet">
      <Container />
      <Container7 />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col h-[565.153px] items-start left-0 pb-0 pt-[-31.988px] px-0 top-[487.9px] w-[422.978px]" data-name="Container">
      <BottomSheet />
    </div>
  );
}

function WelcomeV2Screen3() {
  return (
    <div className="absolute h-[79.989px] left-[109.17px] top-[95.97px] w-[204.647px]" data-name="WelcomeV2Screen">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgWelcomeV2Screen} />
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[60.001px] relative shrink-0 w-[82.389px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[60px] left-[41px] text-[60px] text-[rgba(255,255,255,0.4)] text-center text-nowrap top-[-6.32px] translate-x-[-50%]">🏙️</p>
      </div>
    </div>
  );
}

function WelcomeV2Screen4() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center left-[115.49px] pl-0 pr-[0.018px] py-0 rounded-[24px] size-[191.984px] top-[207.94px]" data-name="WelcomeV2Screen">
      <Container9 />
    </div>
  );
}

function HeroSection() {
  return (
    <div className="absolute bg-gradient-to-b from-[#00289b] h-[487.905px] left-0 to-[#00289b] top-0 via-1/2 w-[422.978px]" data-name="HeroSection">
      <WelcomeV2Screen3 />
      <WelcomeV2Screen4 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Container8 />
      <HeroSection />
    </div>
  );
}