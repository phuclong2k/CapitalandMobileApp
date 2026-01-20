import svgPaths from "./svg-hf36qhh4nc";
import imgImage from "figma:asset/9f15df0fa275df2c3003559c89d9e35299e6789e.png";

function Image() {
  return (
    <div className="absolute h-[251.717px] left-0 top-0 w-[440.173px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container() {
  return <div className="absolute h-[956px] left-0 top-0 w-[440.173px]" data-name="Container" style={{ backgroundImage: "linear-gradient(114.723deg, rgb(250, 250, 250) 0%, rgba(239, 246, 255, 0.3) 50%, rgb(245, 245, 245) 100%)" }} />;
}

function ImageCapitaLand() {
  return (
    <div className="absolute left-[188.08px] opacity-90 size-[63.995px] top-[31.99px]" data-name="Image (CapitaLand)">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[79.989px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[40px] left-[196.43px] text-[#171717] text-[36px] text-center top-[-3.59px] translate-x-[-50%] w-[331px]">Welcome to Capital Resident</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Tinos:Regular',sans-serif] leading-[28px] left-[196.26px] not-italic text-[#525252] text-[20px] text-center text-nowrap top-[-0.71px] translate-x-[-50%]">Your premium living companion</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[11.982px] h-[167.948px] items-start left-0 pb-0 pt-[15.994px] px-[23.982px] top-[111.98px] w-[440.173px]" data-name="Container">
      <Heading />
      <Paragraph />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d={svgPaths.p15593180} id="Vector" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p18bd9800} id="Vector_2" stroke="var(--stroke-0, #404040)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#f5f5f5] content-stretch flex items-center justify-center left-0 pl-0 pr-[0.018px] py-0 rounded-[14px] size-[55.989px] top-0" data-name="Container">
      <Icon />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[28px] left-0 text-[#171717] text-[18px] text-nowrap top-[-0.85px]">Continue as Visitor</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#525252] text-[14px] top-[-0.85px] w-[225px]">Enter your phone number to browse projects and request consultations</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.994px] h-[77.482px] items-start left-[71.98px] top-0 w-[233.985px]" data-name="Container">
      <Heading1 />
      <Paragraph1 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[321.96px] size-[19.988px] top-[3.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p22c5cd40} id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[77.482px] left-[25.13px] top-[25.13px] w-[341.951px]" data-name="Container">
      <Container2 />
      <Container3 />
      <Icon1 />
    </div>
  );
}

function AuthCardAction() {
  return (
    <div className="h-[127.739px] relative shrink-0 w-full" data-name="AuthCardAction">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container4 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e5e5e5] border-[1.146px] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Container5() {
  return <div className="absolute left-[327.07px] opacity-50 rounded-[3.84629e+07px] size-[127.99px] top-[-62.85px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\\'0 0 127.99 127.99\\\' xmlns=\\\'http://www.w3.org/2000/svg\\\' preserveAspectRatio=\\\'none\\\'><rect x=\\\'0\\\' y=\\\'0\\\' height=\\\'100%\\\' width=\\\'100%\\\' fill=\\\'url(%23grad)\\\' opacity=\\\'1\\\'/><defs><radialGradient id=\\\'grad\\\' gradientUnits=\\\'userSpaceOnUse\\\' cx=\\\'0\\\' cy=\\\'0\\\' r=\\\'10\\\' gradientTransform=\\\'matrix(0 -9.0502 -9.0502 0 63.995 63.995)\\\'><stop stop-color=\\\'rgba(0,40,155,0.1)\\\' offset=\\\'0\\\'/><stop stop-color=\\\'rgba(0,0,0,0)\\\' offset=\\\'0.7\\\'/></radialGradient></defs></svg>')" }} />;
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d={svgPaths.p34486780} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p14238680} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p3dc05c00} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex items-center justify-center left-0 pl-0 pr-[0.018px] py-0 rounded-[14px] size-[55.989px] top-0" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[28px] left-0 text-[#171717] text-[18px] text-nowrap top-[-0.85px]">Login / Register</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-0 text-[#525252] text-[14px] top-[-0.85px] w-[218px]">For SPA customers - Access your contracts and payment information</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.994px] h-[77.482px] items-start left-[71.98px] top-0 w-[233.985px]" data-name="Container">
      <Heading2 />
      <Paragraph2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[321.96px] size-[19.988px] top-[3.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p22c5cd40} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[77.482px] left-[25.13px] top-[25.13px] w-[341.951px]" data-name="Container">
      <Container6 />
      <Container7 />
      <Icon3 />
    </div>
  );
}

function AuthCardAction1() {
  return (
    <div className="bg-[rgba(255,255,255,0)] h-[127.739px] relative shrink-0 w-full" data-name="AuthCardAction">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Container5 />
        <Container8 />
      </div>
      <div aria-hidden="true" className="absolute border-[#00289b] border-[1.146px] border-solid inset-0 pointer-events-none shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.994px] h-[312.595px] items-start left-0 px-[23.982px] py-0 top-[279.93px] w-[440.173px]" data-name="Container">
      <AuthCardAction />
      <AuthCardAction1 />
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex h-[18.341px] items-start left-[7.13px] top-[1.15px] w-[34.639px]" data-name="Text">
      <p className="font-['Reddit_Sans:SemiBold',sans-serif] font-semibold leading-[22.75px] relative shrink-0 text-[#00289b] text-[14px] text-center text-nowrap">Note:</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[45.493px] relative shrink-0 w-full" data-name="Paragraph">
      <Text />
      <p className="absolute font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[22.75px] left-[196.77px] text-[#00289b] text-[14px] text-center top-[-0.85px] translate-x-[-50%] w-[310px]">Only customers who have completed SPA signing can register an account</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex flex-col h-[79.774px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[592.52px] w-[392.208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#dbeafe] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph3 />
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[704.283px] left-0 top-[251.72px] w-[440.173px]" data-name="Container">
      <ImageCapitaLand />
      <Container1 />
      <Container9 />
      <Container10 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <Image />
      <Container />
      <Container11 />
    </div>
  );
}