import svgPaths from "./svg-7l5wojf7vk";
import imgImageFeatured from "figma:asset/9353c5753b5c644f83c9ce33009b13794a816bb4.png";
import imgImageCapitalGardenVilla from "figma:asset/e32d6ef4394aa75d38a0297bab4884ea8695a101.png";
import imgVisitorHomeScreen from "figma:asset/8baee8ff90ca35123b57647e8413e242dbeb1d63.png";

function ImageFeatured() {
  return (
    <div className="absolute h-[191.989px] left-0 top-0 w-[442.143px]" data-name="Image (Featured)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageFeatured} />
    </div>
  );
}

function Container() {
  return <div className="absolute bg-gradient-to-t from-[rgba(0,0,0,0.7)] h-[191.989px] left-0 to-[rgba(0,0,0,0)] top-0 w-[442.143px]" data-name="Container" />;
}

function Badge() {
  return (
    <div className="absolute bg-[#fef3c6] h-[19.965px] left-[15.98px] rounded-[38694900px] top-[20.92px] w-[82.652px]" data-name="Badge">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[7.98px] not-italic text-[#bb4d00] text-[12px] top-[-0.17px]">New Launch</p>
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[28.001px] left-[15.98px] top-[48.87px] w-[410.178px]" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[18px] text-white top-[-1.85px]">The Metropole Residences</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute content-stretch flex h-[20.001px] items-start left-[15.98px] top-[76.87px] w-[410.178px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[14px] text-[rgba(255,255,255,0.9)]">District 1, Ho Chi Minh City</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[112.851px] left-0 top-[79.14px] w-[442.143px]" data-name="Container">
      <Badge />
      <Heading2 />
      <Paragraph />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[191.989px] left-[23.98px] overflow-clip rounded-[14px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-[127.97px] w-[442.143px]" data-name="Container">
      <ImageFeatured />
      <Container />
      <Container1 />
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_141_4508)" id="Icon">
          <path d={svgPaths.pd407680} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p27464740} id="Vector_2" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p3357cc40} id="Vector_3" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M8.32614 4.99568H11.6566" id="Vector_4" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M8.32614 8.32614H11.6566" id="Vector_5" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M8.32614 11.6566H11.6566" id="Vector_6" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M8.32614 14.9871H11.6566" id="Vector_7" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_141_4508">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[rgba(144,83,58,0.1)] content-stretch flex items-center justify-center left-[15.98px] rounded-[10px] size-[39.983px] top-[15.98px]" data-name="Container">
      <Icon />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute h-[24.001px] left-[15.98px] top-[67.95px] w-[180.8px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">View Projects</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[16.001px] left-[15.98px] top-[95.93px] w-[180.8px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px]">Browse our portfolio</p>
    </div>
  );
}

function VisitorHomeScreen() {
  return (
    <div className="h-[127.915px] relative rounded-[14px] shrink-0 w-full" data-name="VisitorHomeScreen">
      <Container3 />
      <Container4 />
      <Container5 />
    </div>
  );
}

function Card() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[130.221px] items-start left-0 p-[1.153px] rounded-[14px] top-0 w-[215.071px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <VisitorHomeScreen />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p1a682980} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p4f46f00} id="Vector_2" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 12.4892V2.49784" id="Vector_3" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bg-[rgba(144,83,58,0.1)] content-stretch flex items-center justify-center left-[15.98px] rounded-[10px] size-[39.983px] top-[15.98px]" data-name="Container">
      <Icon1 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[24.001px] left-[15.98px] top-[67.95px] w-[180.818px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Brochures</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[16.001px] left-[15.98px] top-[95.93px] w-[180.818px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px]">Download materials</p>
    </div>
  );
}

function VisitorHomeScreen1() {
  return (
    <div className="h-[127.915px] relative rounded-[14px] shrink-0 w-full" data-name="VisitorHomeScreen">
      <Container6 />
      <Container7 />
      <Container8 />
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[130.221px] items-start left-[227.05px] p-[1.153px] rounded-[14px] top-0 w-[215.089px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <VisitorHomeScreen1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p7ece200} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[rgba(144,83,58,0.1)] content-stretch flex items-center justify-center left-[15.98px] rounded-[10px] size-[39.983px] top-[15.98px]" data-name="Container">
      <Icon2 />
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute h-[24.001px] left-[15.98px] top-[67.95px] w-[180.8px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Consult</p>
    </div>
  );
}

function Container11() {
  return (
    <div className="absolute h-[16.001px] left-[15.98px] top-[95.93px] w-[180.8px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px]">Request a callback</p>
    </div>
  );
}

function VisitorHomeScreen2() {
  return (
    <div className="h-[127.915px] relative rounded-[14px] shrink-0 w-full" data-name="VisitorHomeScreen">
      <Container9 />
      <Container10 />
      <Container11 />
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[130.221px] items-start left-0 p-[1.153px] rounded-[14px] top-[142.2px] w-[215.071px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <VisitorHomeScreen2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_141_4477)" id="Icon">
          <path d="M6.66091 1.66523V4.99568" id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M13.3218 1.66523V4.99568" id="Vector_2" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.pbc49700} id="Vector_3" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M2.49784 8.32614H17.4849" id="Vector_4" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_141_4477">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute bg-[rgba(144,83,58,0.1)] content-stretch flex items-center justify-center left-[15.98px] rounded-[10px] size-[39.983px] top-[15.98px]" data-name="Container">
      <Icon3 />
    </div>
  );
}

function Container13() {
  return (
    <div className="absolute h-[24.001px] left-[15.98px] top-[67.95px] w-[180.818px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Visit</p>
    </div>
  );
}

function Container14() {
  return (
    <div className="absolute h-[16.001px] left-[15.98px] top-[95.93px] w-[180.818px]" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px]">Book showroom tour</p>
    </div>
  );
}

function VisitorHomeScreen3() {
  return (
    <div className="h-[127.915px] relative rounded-[14px] shrink-0 w-full" data-name="VisitorHomeScreen">
      <Container12 />
      <Container13 />
      <Container14 />
    </div>
  );
}

function Card3() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[130.221px] items-start left-[227.05px] p-[1.153px] rounded-[14px] top-[142.2px] w-[215.089px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <VisitorHomeScreen3 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute h-[272.425px] left-[23.98px] top-[343.94px] w-[442.143px]" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[147.087px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">Featured Projects</p>
      </div>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[55.23px] size-[15.983px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g id="Icon">
          <path d={svgPaths.p3d210a80} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[71.21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[26.5px] not-italic text-[#90533a] text-[14px] text-center top-[-2px] translate-x-[-50%]">View All</p>
        <Icon4 />
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex h-[28.001px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <Button />
    </div>
  );
}

function ImageTheMetropoleResidences() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[95.986px]" data-name="Image (The Metropole Residences)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageFeatured} />
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-[#dcfce7] h-[19.965px] left-0 rounded-[38694900px] top-[4.94px] w-[81.228px]" data-name="Badge">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[7.98px] not-italic text-[#008236] text-[12px] top-[-0.17px]">Now Selling</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute h-[24.001px] left-0 overflow-clip top-[32.88px] w-[303.903px]" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">The Metropole Residences</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[20.001px] items-start left-0 top-[60.87px] w-[303.903px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">District 1, Ho Chi Minh City</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute content-stretch flex h-[20.001px] items-start left-0 top-[84.85px] w-[303.903px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#90533a] text-[14px]">7.5B - 15B VND</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="flex-[1_0_0] h-[104.851px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Badge1 />
        <Heading3 />
        <Paragraph1 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function VisitorHomeScreen4() {
  return (
    <div className="h-[128.816px] relative shrink-0 w-full" data-name="VisitorHomeScreen">
      <div className="content-stretch flex gap-[15.983px] items-start pb-0 pt-[11.982px] px-[11.982px] relative size-full">
        <ImageTheMetropoleResidences />
        <Container17 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white h-[131.122px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <VisitorHomeScreen4 />
      </div>
    </div>
  );
}

function ImageCapitalGardenVilla() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[95.986px]" data-name="Image (Capital Garden Villa)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageCapitalGardenVilla} />
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#dcfce7] h-[19.965px] left-0 rounded-[38694900px] top-[4.94px] w-[81.228px]" data-name="Badge">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[7.98px] not-italic text-[#008236] text-[12px] top-[-0.17px]">Now Selling</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[24.001px] left-0 overflow-clip top-[32.88px] w-[303.903px]" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Capital Garden Villa</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute content-stretch flex h-[20.001px] items-start left-0 top-[60.87px] w-[303.903px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">District 2, Ho Chi Minh City</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute content-stretch flex h-[20.001px] items-start left-0 top-[84.85px] w-[303.903px]" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#90533a] text-[14px]">12B - 25B VND</p>
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1_0_0] h-[104.851px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Badge2 />
        <Heading4 />
        <Paragraph3 />
        <Paragraph4 />
      </div>
    </div>
  );
}

function VisitorHomeScreen5() {
  return (
    <div className="h-[128.816px] relative shrink-0 w-full" data-name="VisitorHomeScreen">
      <div className="content-stretch flex gap-[15.983px] items-start pb-0 pt-[11.982px] px-[11.982px] relative size-full">
        <ImageCapitalGardenVilla />
        <Container18 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white h-[131.122px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <VisitorHomeScreen5 />
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[274.227px] items-start relative shrink-0 w-full" data-name="Container">
      <Card4 />
      <Card5 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[318.21px] items-start left-0 px-[23.983px] py-0 top-[648.35px] w-[490.109px]" data-name="Container">
      <Container16 />
      <Container19 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[229.126px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">Refundable Booking Forms</p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-[55.23px] size-[15.983px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g id="Icon">
          <path d={svgPaths.p3d210a80} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[71.21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[26.5px] not-italic text-[#90533a] text-[14px] text-center top-[-2px] translate-x-[-50%]">View All</p>
        <Icon5 />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex h-[28.001px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading5 />
      <Button1 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[23.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9829 23.9829">
        <g id="Icon">
          <path d={svgPaths.p2e12cb00} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p27d9c500} id="Vector_2" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p4f8f300} id="Vector_3" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-[rgba(144,83,58,0.1)] relative rounded-[10px] shrink-0 size-[47.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Digital Signing Center</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">View and sign your booking forms with KYTA</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="flex-[1_0_0] h-[47.984px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Heading6 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p238c4340} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function VisitorHomeScreen6() {
  return (
    <div className="h-[47.984px] relative shrink-0 w-full" data-name="VisitorHomeScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[15.983px] items-center relative size-full">
          <Container22 />
          <Container23 />
          <Icon7 />
        </div>
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-white h-[82.255px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <VisitorHomeScreen6 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[126.239px] items-start left-0 px-[23.983px] py-0 top-[998.54px] w-[490.109px]" data-name="Container">
      <Container21 />
      <Card6 />
    </div>
  );
}

function VisitorHomeScreen7() {
  return (
    <div className="absolute h-[158.204px] left-0 opacity-5 top-0 w-[439.836px]" data-name="VisitorHomeScreen">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgVisitorHomeScreen} />
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[16px] text-white top-[-1.85px]">Already a Customer?</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[40.002px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.9)] top-[-2px] w-[374px]">Login to access your contract details, payment schedule, and loyalty rewards</p>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white h-[38.272px] relative rounded-[14px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#90533a] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[17.153px] py-[9.153px] relative size-full">
          <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#90533a] text-[14px] text-center">Login to Your Account</p>
        </div>
      </div>
    </div>
  );
}

function VisitorHomeScreen8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[126.239px] items-start left-[15.98px] top-[15.98px] w-[407.871px]" data-name="VisitorHomeScreen">
      <Heading7 />
      <Paragraph6 />
      <Button2 />
    </div>
  );
}

function Card7() {
  return (
    <div className="absolute bg-white border-[#f3f4f6] border-[1.153px] border-solid h-[160.511px] left-[23.98px] overflow-clip rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] top-[1156.76px] w-[442.143px]" data-name="Card">
      <VisitorHomeScreen7 />
      <VisitorHomeScreen8 />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[154.132px] relative shrink-0 w-[319.994px]" data-name="Image">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-contain pointer-events-none size-full" src={imgVisitorHomeScreen} />
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex h-[143.951px] items-center justify-center left-0 opacity-6 pl-0 pr-[0.018px] py-0 top-0 w-[490.109px]" data-name="Container">
      <Image />
    </div>
  );
}

function Container26() {
  return <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0)] h-[3.982px] left-0 to-[rgba(0,0,0,0)] top-[139.97px] via-1/2 via-[rgba(255,255,255,0.2)] w-[490.109px]" data-name="Container" />;
}

function Heading() {
  return (
    <div className="content-stretch flex h-[32.001px] items-start relative shrink-0 w-full" data-name="Heading 1">
      <p className="css-4hzbpn flex-[1_0_0] font-['Reddit_Sans:Bold',sans-serif] font-bold leading-[32px] min-h-px min-w-px relative text-[24px] text-white">Discover Your Dream Home</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Reddit_Sans:Regular',sans-serif] font-normal leading-[24px] left-0 text-[16px] text-[rgba(255,255,255,0.9)] top-[-0.85px]">Premium living by CapitaLand</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[63.984px] items-start left-[23.98px] top-[47.98px] w-[442.143px]" data-name="Container">
      <Heading />
      <Paragraph7 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute bg-gradient-to-b from-[#90533a] h-[143.951px] left-0 overflow-clip to-[#7a4531] top-0 w-[490.109px]" data-name="Container">
      <Container25 />
      <Container26 />
      <Container27 />
    </div>
  );
}

function VisitorHomeScreen9() {
  return (
    <div className="bg-[#f9fafb] h-[1421.243px] relative shrink-0 w-full" data-name="VisitorHomeScreen">
      <Container2 />
      <Container15 />
      <Container20 />
      <Container24 />
      <Card7 />
      <Container28 />
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1421.243px] items-start left-0 top-0 w-[490.109px]" data-name="App">
      <VisitorHomeScreen9 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="h-[21.981px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[12.5%] left-[37.5%] right-[37.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-11.11%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.327 10.0746">
            <path d={svgPaths.p21c82ea0} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83175" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.34%_12.5%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.26%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3175 19.2329">
            <path d={svgPaths.pf81f300} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83175" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 size-[21.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon8 />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[32.992px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[16px] left-[16px] not-italic text-[#90533a] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Home</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[63.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.983px] items-center justify-center pb-[0.999px] pt-0 px-0 relative size-full">
        <Container29 />
        <Text />
      </div>
    </div>
  );
}

function Icon9() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[8.33%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6566 18.3175">
            <path d={svgPaths.pb3f1180} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-[8.33%] right-3/4 top-1/2" data-name="Vector">
        <div className="absolute inset-[-10%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 9.99137">
            <path d={svgPaths.p1fcd3ec0} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[8.33%] left-3/4 right-[8.33%] top-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-7.69%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 12.4892">
            <path d={svgPaths.p6150580} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-3/4 left-[41.67%] right-[41.67%] top-1/4" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 1.66523">
            <path d="M0.832614 0.832614H4.16307" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[41.67%_41.67%_58.33%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 1.66523">
            <path d="M0.832614 0.832614H4.16307" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[58.33%_41.67%_41.67%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 1.66523">
            <path d="M0.832614 0.832614H4.16307" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/4 left-[41.67%] right-[41.67%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99568 1.66523">
            <path d="M0.832614 0.832614H4.16307" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon9 />
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[43.155px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Projects</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[67.12px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container30 />
        <Text1 />
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/4 left-[41.67%] right-[37.5%] top-3/4" data-name="Vector">
        <div className="absolute inset-[-0.83px_-20%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.8283 1.66523">
            <path d="M4.99568 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-[41.67%] right-1/4 top-[58.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32614 1.66523">
            <path d="M7.49353 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3175 18.3175">
            <path d={svgPaths.p31e33600} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[58.33%] left-[41.67%] right-1/4 top-1/4" data-name="Vector">
        <div className="absolute inset-[-25%_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32614 4.99568">
            <path d={svgPaths.p9faaf00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon10 />
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[29.821px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[15.5px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">News</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[63.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container31 />
        <Text2 />
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3175 18.3175">
            <path d={svgPaths.p3fe5a800} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_37.5%_45.83%_37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66091 6.66091">
            <path d={svgPaths.p3c2a4100} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_29.17%_13.91%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-27.31%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99137 4.71426">
            <path d={svgPaths.p38896300} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[44.831px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Account</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[68.795px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container32 />
        <Text3 />
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[28.271px] pr-[28.289px] py-0 relative size-full">
          <Button3 />
          <Button4 />
          <Button5 />
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[57.083px] items-start left-0 pb-0 pt-[1.153px] px-0 top-[1205.67px] w-[490.109px]" data-name="BottomNav">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[1.153px] inset-0 pointer-events-none" />
      <Container33 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-[#e8e8e6] relative size-full" data-name="Mobile Customer App Prototype">
      <App />
      <BottomNav />
    </div>
  );
}