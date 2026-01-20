import svgPaths from "./svg-33bt9p8wp6";
import imgImage from "figma:asset/9f15df0fa275df2c3003559c89d9e35299e6789e.png";
import imgImage2 from "figma:asset/a45631757f84c0457d450140c170de7dcb2d83cf.png";

function Image() {
  return (
    <div className="absolute h-[292.797px] left-[489px] top-0 w-[512px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[80px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[40px] left-[232.3px] text-[#171717] text-[36px] text-center top-[-3px] translate-x-[-50%] w-[331px]">Welcome to Capital Resident</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Tinos:Regular',sans-serif] leading-[28px] left-[232.11px] not-italic text-[#525252] text-[20px] text-center text-nowrap top-0 translate-x-[-50%]">Your premium living companion</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] h-[168px] items-start left-0 pb-0 pt-[16px] px-[24px] top-[112px] w-[512px]" data-name="Container">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">
          <path d={svgPaths.p3cde6400} id="Vector" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
          <path d={svgPaths.p25c6f00} id="Vector_2" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-[#f5f5f5] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[56px] top-0" data-name="Container">
      <Icon />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[28px] left-0 text-[#171717] text-[18px] text-nowrap top-[2px]">Continue as Visitor</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#525252] text-[14px] top-px w-[274px]">Enter your phone number to browse projects and request consultations</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[77.5px] items-start left-[72px] top-0 w-[306px]" data-name="Container">
      <Heading1 />
      <Paragraph1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[394px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pf9ff300} id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[77.5px] left-[25px] top-[25px] w-[414px]" data-name="Container">
      <Container1 />
      <Container2 />
      <Icon1 />
    </div>
  );
}

function AuthCardAction() {
  return (
    <div className="h-[127.5px] relative shrink-0 w-full" data-name="AuthCardAction">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e5e5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container4() {
  return <div className="absolute left-[398px] opacity-50 rounded-[3.35544e+07px] size-[128px] top-[-62px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 128 128\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(0 -9.051 -9.051 0 64 64)\\\'><stop stop-color=\\\'rgba(0,40,155,0.1)\\\' offset=\\\'0\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.7\\\'/></radialGradient></defs></svg>')" }} />;
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Icon">
          <path d={svgPaths.p1fa66600} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
          <path d={svgPaths.p2c5ba380} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
          <path d={svgPaths.p1a262bc0} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-0 rounded-[14px] size-[56px] top-0" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[28px] left-0 text-[#171717] text-[18px] text-nowrap top-[2px]">Login / Register</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#525252] text-[14px] top-px w-[265px]">For SPA customers - Access your contracts and payment information</p>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[4px] h-[77.5px] items-start left-[72px] top-0 w-[304px]" data-name="Container">
      <Heading2 />
      <Paragraph2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[392px] size-[20px] top-[4px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.pf9ff300} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[77.5px] left-[26px] top-[26px] w-[412px]" data-name="Container">
      <Container5 />
      <Container6 />
      <Icon3 />
    </div>
  );
}

function AuthCardAction1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[129.5px] relative shrink-0 w-full" data-name="AuthCardAction">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container4 />
        <Container7 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#00289b] border-solid inset-0 pointer-events-none shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] h-[305px] items-start left-0 px-[24px] py-0 top-[280px] w-[512px]" data-name="Container">
      <AuthCardAction />
      <AuthCardAction1 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[15px] items-start left-[14.63px] top-[3px] w-[32.656px]" data-name="Text">
      <p className="font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[22.75px] relative shrink-0 text-[#00289b] text-[14px] text-center text-nowrap">Note:</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-full" data-name="Paragraph">
      <Text />
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-[231.78px] text-[#00289b] text-[14px] text-center top-px translate-x-[-50%] w-[369px]">Only customers who have completed SPA signing can register an account</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex flex-col h-[79.5px] items-start left-[24px] pb-px pt-[17px] px-[17px] rounded-[14px] top-[585px] w-[464px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#dbeafe] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph3 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute h-[696.5px] left-[489px] top-[292.8px] w-[512px]" data-name="Container">
      <div className="absolute h-[115px] left-[101px] top-[26.2px] w-[294px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <Container />
      <Container8 />
      <Container9 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Image />
      <Container10 />
    </div>
  );
}