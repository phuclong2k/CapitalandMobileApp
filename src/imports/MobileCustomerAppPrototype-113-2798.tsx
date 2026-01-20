import svgPaths from "./svg-df1lhycqif";
import imgImageTheMetropoleResidences from "figma:asset/9353c5753b5c644f83c9ce33009b13794a816bb4.png";
import imgImageCapitalGardenVilla from "figma:asset/e32d6ef4394aa75d38a0297bab4884ea8695a101.png";
import imgImageAscottTower from "figma:asset/fc8e10ca295546aa3e577f91765db0d19f9544b1.png";

function ImageTheMetropoleResidences() {
  return (
    <div className="absolute h-[256px] left-0 top-0 w-[512px]" data-name="Image (The Metropole Residences)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageTheMetropoleResidences} />
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#dcfce7] content-stretch flex h-[28px] items-center left-[395.81px] px-[12px] py-[4px] rounded-[33554400px] top-[16px] w-[100.188px]" data-name="Badge">
      <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#008236] text-[14px]">Now Selling</p>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[256px] relative shrink-0 w-full" data-name="Container">
      <ImageTheMetropoleResidences />
      <Badge />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex h-[32px] items-start relative shrink-0 w-full" data-name="Heading 1">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Bold',sans-serif] leading-[32px] min-h-px min-w-px not-italic relative text-[#101828] text-[24px]">The Metropole Residences</p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14548f00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p17781bc0} id="Vector_2" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[24px] relative shrink-0 w-[190.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] top-[-2px]">District 1, Ho Chi Minh City</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[8px] h-[24px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon />
      <Text />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[28px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#2d3648] text-[18px] top-[-1px]">7.5B - 15B VND</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[104px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Container1 />
      <Paragraph />
    </div>
  );
}

function ProjectDetailScreen() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">About</p>
    </div>
  );
}

function ProjectDetailScreen1() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[26px] left-0 not-italic text-[#364153] text-[16px] top-[-2px] w-[400px]">Luxury high-rise living in the heart of the city. Experience premium amenities and stunning city views.</p>
    </div>
  );
}

function ProjectDetailScreen2() {
  return (
    <div className="h-[130px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[26px] left-0 not-italic text-[#364153] text-[16px] top-[-2px] w-[426px]">Experience unparalleled luxury with world-class amenities including infinity pool, state-of-the-art fitness center, private gardens, and 24/7 concierge service. Strategically located in the heart of the city with easy access to shopping, dining, and entertainment.</p>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white h-[264px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <ProjectDetailScreen />
        <ProjectDetailScreen1 />
        <ProjectDetailScreen2 />
      </div>
    </div>
  );
}

function ProjectDetailScreen3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Key Features</p>
    </div>
  );
}

function Container3() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container4() {
  return (
    <div className="col-[1] css-3foyfs relative row-[1] self-stretch shrink-0" data-name="Container">
      <Container3 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">Swimming Pool</p>
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container6() {
  return (
    <div className="col-[2] css-3foyfs relative row-[1] self-stretch shrink-0" data-name="Container">
      <Container5 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">{`Gym & Spa`}</p>
    </div>
  );
}

function Container7() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container8() {
  return (
    <div className="col-[1] css-3foyfs relative row-[2] self-stretch shrink-0" data-name="Container">
      <Container7 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">Gardens</p>
    </div>
  );
}

function Container9() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container10() {
  return (
    <div className="col-[2] css-3foyfs relative row-[2] self-stretch shrink-0" data-name="Container">
      <Container9 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">Security 24/7</p>
    </div>
  );
}

function Container11() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container12() {
  return (
    <div className="col-[1] css-3foyfs relative row-[3] self-stretch shrink-0" data-name="Container">
      <Container11 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">Parking</p>
    </div>
  );
}

function Container13() {
  return <div className="absolute bg-[#00c950] left-0 rounded-[33554400px] size-[6px] top-[7px]" data-name="Container" />;
}

function Container14() {
  return (
    <div className="col-[2] css-3foyfs relative row-[3] self-stretch shrink-0" data-name="Container">
      <Container13 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[14px] not-italic text-[#364153] text-[14px] top-[-2px]">Club House</p>
    </div>
  );
}

function ProjectDetailScreen4() {
  return (
    <div className="gap-[12px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(3,_minmax(0,_1fr))] h-[84px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <Container4 />
      <Container6 />
      <Container8 />
      <Container10 />
      <Container12 />
      <Container14 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white h-[154px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <ProjectDetailScreen3 />
        <ProjectDetailScreen4 />
      </div>
    </div>
  );
}

function ProjectDetailScreen5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Unit Types</p>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">2 Bedroom</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">75-85 m²</p>
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[44px] relative shrink-0 w-[80.156px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container15 />
        <Container16 />
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#dcfce7] h-[20px] relative rounded-[33554400px] shrink-0 w-[65.234px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#008236] text-[12px]">Available</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex h-[61px] items-center justify-between pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <Container17 />
      <Badge1 />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">3 Bedroom</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">95-110 m²</p>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[44px] relative shrink-0 w-[80.156px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container19 />
        <Container20 />
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#dcfce7] h-[20px] relative rounded-[33554400px] shrink-0 w-[65.234px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#008236] text-[12px]">Available</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex h-[61px] items-center justify-between pb-px pt-0 px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <Container21 />
      <Badge2 />
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Penthouse</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">140-160 m²</p>
    </div>
  );
}

function Container25() {
  return (
    <div className="h-[44px] relative shrink-0 w-[76.031px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container23 />
        <Container24 />
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[#fef3c6] h-[20px] relative rounded-[33554400px] shrink-0 w-[56.641px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#bb4d00] text-[12px]">Limited</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex h-[60px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container25 />
      <Badge3 />
    </div>
  );
}

function ProjectDetailScreen6() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[206px] items-start relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <Container18 />
      <Container22 />
      <Container26 />
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white h-[276px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <ProjectDetailScreen5 />
        <ProjectDetailScreen6 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[24px] relative shrink-0 w-[98.922px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Photo Gallery</p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[55.23px] size-[16px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #2D3648)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="h-[20px] relative shrink-0 w-[71.234px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[26.5px] not-italic text-[#2d3648] text-[14px] text-center top-[-2px] translate-x-[-50%]">View All</p>
        <Icon1 />
      </div>
    </div>
  );
}

function ProjectDetailScreen7() {
  return (
    <div className="content-stretch flex h-[24px] items-center justify-between relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <Heading2 />
      <Button />
    </div>
  );
}

function ImageGallery() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Image (Gallery 1)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageTheMetropoleResidences} />
    </div>
  );
}

function Container27() {
  return (
    <div className="col-[1] content-stretch css-vsca90 flex flex-col items-start overflow-clip relative rounded-[10px] row-[1] self-stretch shrink-0" data-name="Container">
      <ImageGallery />
    </div>
  );
}

function ImageGallery1() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Image (Gallery 2)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageTheMetropoleResidences} />
    </div>
  );
}

function Container28() {
  return (
    <div className="col-[2] content-stretch css-vsca90 flex flex-col items-start overflow-clip relative rounded-[10px] row-[1] self-stretch shrink-0" data-name="Container">
      <ImageGallery1 />
    </div>
  );
}

function ImageGallery2() {
  return (
    <div className="h-[96px] relative shrink-0 w-full" data-name="Image (Gallery 3)">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImageTheMetropoleResidences} />
    </div>
  );
}

function Container29() {
  return (
    <div className="col-[3] content-stretch css-vsca90 flex flex-col items-start overflow-clip relative rounded-[10px] row-[1] self-stretch shrink-0" data-name="Container">
      <ImageGallery2 />
    </div>
  );
}

function ProjectDetailScreen8() {
  return (
    <div className="gap-[8px] grid grid-cols-[repeat(3,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[96px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <Container27 />
      <Container28 />
      <Container29 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white h-[166px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-px pt-[17px] px-[17px] relative size-full">
        <ProjectDetailScreen7 />
        <ProjectDetailScreen8 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Other Projects</p>
    </div>
  );
}

function ImageCapitalGardenVilla() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[80px]" data-name="Image (Capital Garden Villa)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageCapitalGardenVilla} />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Capital Garden Villa</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">District 2, Ho Chi Minh City</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="flex-[1_0_0] h-[80px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading3 />
        <Paragraph1 />
      </div>
    </div>
  );
}

function ProjectDetailScreen9() {
  return (
    <div className="h-[104px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <div className="content-stretch flex gap-[12px] items-start pb-0 pt-[12px] px-[12px] relative size-full">
        <ImageCapitalGardenVilla />
        <Container30 />
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white h-[106px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-px relative size-full">
        <ProjectDetailScreen9 />
      </div>
    </div>
  );
}

function ImageAscottTower() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[80px]" data-name="Image (Ascott Tower)">
      <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-[10px] size-full" src={imgImageAscottTower} />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-2px]">Ascott Tower</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="content-stretch flex h-[20px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#4a5565] text-[14px]">Binh Thanh District, HCMC</p>
    </div>
  );
}

function Container31() {
  return (
    <div className="flex-[1_0_0] h-[80px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading5 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function ProjectDetailScreen10() {
  return (
    <div className="h-[104px] relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <div className="content-stretch flex gap-[12px] items-start pb-0 pt-[12px] px-[12px] relative size-full">
        <ImageAscottTower />
        <Container31 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white h-[106px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-px relative size-full">
        <ProjectDetailScreen10 />
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[224px] items-start relative shrink-0 w-full" data-name="Container">
      <Card4 />
      <Card5 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[260px] items-start relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Container32 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[62.5%_12.5%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 6.66667">
            <path d={svgPaths.p3e05ba00} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[41.67%_29.17%_37.5%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-20%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 5.83333">
            <path d={svgPaths.p2dc3c480} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[37.5%] left-1/2 right-1/2 top-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-8.33%_-0.83px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1.66667 11.6667">
            <path d="M0.833333 10.8333V0.833333" id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[66.27px] size-[20px] top-[16px]" data-name="Text">
      <Icon2 />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white col-[1] css-3foyfs relative rounded-[14px] row-[1] self-stretch shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#90533a] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Text1 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-[127.77px] not-italic text-[#90533a] text-[16px] text-center top-[12px] translate-x-[-50%]">Brochure</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
            <path d={svgPaths.p3dc58000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[73.28px] size-[20px] top-[16px]" data-name="Text">
      <Icon3 />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-[#90533a] col-[2] css-3foyfs relative rounded-[14px] row-[1] self-stretch shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0" data-name="Button">
      <Text2 />
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[24px] left-[127.78px] not-italic text-[16px] text-center text-white top-[12px] translate-x-[-50%]">Inquire</p>
    </div>
  );
}

function Container34() {
  return (
    <div className="gap-[12px] grid grid-cols-[repeat(2,_minmax(0,_1fr))] grid-rows-[repeat(1,_minmax(0,_1fr))] h-[52px] relative shrink-0 w-full" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[1468px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-0 pt-[24px] px-[24px] relative size-full">
        <Container2 />
        <Card />
        <Card1 />
        <Card2 />
        <Card3 />
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function ProjectDetailScreen11() {
  return (
    <div className="bg-[#f9fafb] content-stretch flex flex-col h-[1785px] items-start pb-0 pt-[61px] px-0 relative shrink-0 w-full" data-name="ProjectDetailScreen">
      <Container />
      <Container35 />
    </div>
  );
}

function App() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[1785px] items-start left-[495.5px] top-0 w-[512px]" data-name="App">
      <ProjectDetailScreen11 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="h-[20px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[20.83%] left-[20.83%] right-1/2 top-[20.83%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.5 13.3333">
            <path d={svgPaths.p37c3e100} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 1.66667">
            <path d="M12.5 0.833333H0.833333" id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[8px] px-[8px] relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[28px] relative shrink-0 w-[117.5px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1px]">Project Details</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex gap-[12px] h-[36px] items-center pl-[-8px] pr-0 py-0 relative shrink-0 w-full" data-name="Container">
      <Button3 />
      <Heading1 />
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[61px] items-start left-[495.5px] pb-px pt-[12px] px-[16px] top-[875px] w-[512px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <Container36 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-[#e8e8e6] relative size-full" data-name="Mobile Customer App Prototype">
      <App />
      <TopBar />
    </div>
  );
}