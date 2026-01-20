import svgPaths from "./svg-fl5eq4jbt2";
import imgImage from "figma:asset/eaedb87a9a5b06d8e567881517bdc0e6ad6ca33b.png";
import imgImage1 from "figma:asset/57b89f600f7a1496a9de80f20207b6afc1b5518a.png";

function Paragraph() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="basis-0 font-['Arimo:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#6a7282] text-[14px]">Welcome 👋</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-full" data-name="Heading 1">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[32px] left-0 text-[#101828] text-[24px] text-nowrap top-[-3.15px]">Nguyen Van An</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.994px] h-[55.989px] items-start left-0 top-0 w-[174.736px]" data-name="Container">
      <Paragraph />
      <Heading />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[7.99px] size-[23.982px] top-[7.99px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9824 23.9824">
        <g id="Icon">
          <path d={svgPaths.p32c5ee40} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99853" />
          <path d={svgPaths.p17288b00} id="Vector_2" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99853" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return <div className="absolute bg-[#ff1e28] left-[27.98px] rounded-[3.84629e+07px] size-[7.988px] top-[3.99px]" data-name="Text" />;
}

function Button() {
  return (
    <div className="absolute left-[335.05px] rounded-[3.84629e+07px] size-[39.959px] top-0" data-name="Button">
      <Icon />
      <Text />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[55.989px] relative shrink-0 w-full" data-name="Container">
      <Container />
      <Button />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[97.559px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#4a5565] text-[14px] text-nowrap">Your Total Asset</p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[55.72px] size-[13.988px] top-[8.13px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9882 13.9882">
        <g id="Icon">
          <path d={svgPaths.p11a5dc60} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16569" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="basis-0 bg-white grow h-[30.251px] min-h-px min-w-px relative rounded-[3.84629e+07px] shrink-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[3.84629e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[31.63px] text-[#364153] text-[12px] text-center top-[4.98px] translate-x-[-50%] w-[37px]">2 units</p>
        <Icon1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[15.994px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6621 10.662">
            <path d={svgPaths.p3c6027c0} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33141 5.33141">
            <path d={svgPaths.p280ddb00} id="Vector" stroke="var(--stroke-0, #4A5565)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[3.84629e+07px] shrink-0 size-[27.959px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[5.982px] px-[5.982px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[30.251px] relative shrink-0 w-[118.784px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.988px] items-center relative size-full">
        <Button1 />
        <Button2 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[30.251px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Paragraph1 />
          <Container2 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[36px] left-0 text-[#101828] text-[30px] text-nowrap top-[-3.29px]">20.800.000.000 ₫</p>
    </div>
  );
}

function CustomerHomeScreen() {
  return (
    <div className="h-[122.205px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex flex-col gap-[11.982px] items-start pb-0 pt-[19.988px] px-[19.988px] relative size-full">
        <Container3 />
        <Heading1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="h-[124.497px] relative rounded-[14px] shrink-0 w-full" data-name="Card" style={{ backgroundImage: "linear-gradient(161.635deg, rgb(249, 250, 251) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <CustomerHomeScreen />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[23.982px] h-[276.433px] items-start left-0 pb-0 pt-[47.983px] px-[23.982px] top-0 w-[422.978px]" data-name="Container">
      <Container1 />
      <Card />
    </div>
  );
}

function Container5() {
  return <div className="bg-[#00c950] rounded-[3.84629e+07px] shrink-0 size-[7.988px]" data-name="Container" />;
}

function Paragraph2() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[22.37px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] text-nowrap top-[-2.15px]">Paid</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex gap-[7.988px] h-[15.994px] items-center relative shrink-0 w-full" data-name="Container">
      <Container5 />
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">5.950.000.000 ₫</p>
    </div>
  );
}

function Container7() {
  return (
    <div className="basis-0 grow h-[47.983px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container6 />
        <Paragraph3 />
      </div>
    </div>
  );
}

function Container8() {
  return <div className="bg-[#fe9a00] rounded-[3.84629e+07px] shrink-0 size-[7.988px]" data-name="Container" />;
}

function Paragraph4() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[65.75px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] text-nowrap top-[-2.15px]">Outstanding</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[7.988px] h-[15.994px] items-center relative shrink-0 w-full" data-name="Container">
      <Container8 />
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">2.550.000.000 ₫</p>
    </div>
  );
}

function Container10() {
  return (
    <div className="basis-0 grow h-[47.983px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container9 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex h-[47.983px] items-center justify-between pl-0 pr-[-0.018px] py-0 relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container10 />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[45.601px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] text-nowrap top-[-2.15px]">Progress</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[32.991px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-2.15px] w-[33px]">28.6%</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Text1 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return <div className="bg-[#00289b] h-[7.988px] rounded-[3.84629e+07px] shrink-0 w-full" data-name="Container" />;
}

function Container14() {
  return (
    <div className="bg-[#f3f4f6] h-[7.988px] relative rounded-[3.84629e+07px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-0 pr-[237.567px] py-0 relative size-full">
          <Container13 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col gap-[7.988px] h-[31.971px] items-start relative shrink-0 w-full" data-name="Container">
      <Container12 />
      <Container14 />
    </div>
  );
}

function CustomerHomeScreen1() {
  return (
    <div className="h-[135.924px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex flex-col gap-[15.994px] items-start pb-0 pt-[19.988px] px-[19.988px] relative size-full">
        <Container11 />
        <Container15 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[138.217px] items-start left-[23.98px] p-[1.146px] rounded-[14px] top-[276.43px] w-[375.014px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen1 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2771)" id="Icon">
          <path d={svgPaths.pf874900} id="Vector" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M9.99415 7.49562V10.827" id="Vector_2" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d="M9.99415 14.1584H10.0025" id="Vector_3" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2771">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BoldText() {
  return (
    <div className="absolute h-[18.341px] left-0 top-0 w-[125.142px]" data-name="Bold Text">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[20px] left-0 text-[#7b3306] text-[14px] top-[-2px] w-[126px]">Payment Due Soon</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[20.006px] left-0 top-[24px] w-[238.122px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#7b3306] text-[14px] top-[-2px] w-[196px]">4th Installment: 1.275.000.000 ₫</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="basis-0 grow h-[44.007px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <BoldText />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[35.983px] relative rounded-[14px] shrink-0 w-[62.652px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-center text-nowrap">View</p>
      </div>
    </div>
  );
}

function CustomerHomeScreen2() {
  return (
    <div className="h-[44.007px] relative shrink-0 w-[308.762px]" data-name="CustomerHomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container16 />
        <Button3 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[44.007px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon3 />
      <CustomerHomeScreen2 />
    </div>
  );
}

function Alert() {
  return (
    <div className="absolute bg-[#fffbeb] content-stretch flex flex-col h-[78.288px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[438.63px] w-[375.014px]" data-name="Alert">
      <div aria-hidden="true" className="absolute border-[#fee685] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container17 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">Discover</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d={svgPaths.p17ad8f10} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p292dce00} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M11.6643 10.4979H9.33146" id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M18.6629 15.1636H9.33146" id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M18.6629 19.8293H9.33146" id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.989px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon4 />
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[14.991px] relative shrink-0 w-[51.78px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[15px] left-[26px] text-[#101828] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Contracts</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.988px] h-[78.968px] items-center left-0 top-0 w-[69.189px]" data-name="Button">
      <Container18 />
      <Text3 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d={svgPaths.p3ea3a020} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p2116e880} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p1adf8d80} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p1df91f00} id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container19() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.989px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[14.991px] relative shrink-0 w-[35.069px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[15px] left-[18.5px] text-[#101828] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Events</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.988px] h-[78.968px] items-center left-[85.18px] top-0 w-[69.189px]" data-name="Button">
      <Container19 />
      <Text4 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d="M11.6643 13.9972H16.3301" id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M11.6643 9.33146H16.3301" id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p2b2bf9c0} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p17a5f2c0} id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p3a813c00} id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container20() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.989px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon6 />
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[14.991px] relative shrink-0 w-[43.147px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[15px] left-[22px] text-[#101828] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Projects</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.988px] h-[78.968px] items-center left-[170.37px] top-0 w-[69.189px]" data-name="Button">
      <Container20 />
      <Text5 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[27.994px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9944 27.9944">
        <g id="Icon">
          <path d="M9.33146 2.33286V6.99859" id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M18.6629 2.33286V6.99859" id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d={svgPaths.p347037a0} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
          <path d="M3.4993 11.6643H24.4951" id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33286" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.989px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon7 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[14.991px] relative shrink-0 w-[54.628px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[15px] left-[27px] text-[#101828] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Book Visit</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.988px] h-[78.968px] items-center left-[255.55px] top-0 w-[69.207px]" data-name="Button">
      <Container21 />
      <Text6 />
    </div>
  );
}

function CustomerHomeScreen3() {
  return (
    <div className="h-[78.968px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white h-[129.225px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start pb-[1.146px] pt-[25.129px] px-[25.129px] relative size-full">
        <CustomerHomeScreen3 />
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.994px] h-[173.214px] items-start left-0 px-[23.982px] py-0 top-[540.9px] w-[422.978px]" data-name="Container">
      <Heading3 />
      <Card2 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g clipPath="url(#clip0_36_2749)" id="Icon">
          <path d={svgPaths.p9c0fe70} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p6857ad0} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
        <defs>
          <clipPath id="clip0_36_2749">
            <rect fill="white" height="19.9883" width="19.9883" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p19cc3fc0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p38adfb00} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          <path d={svgPaths.p5a44700} id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function BoldText1() {
  return (
    <div className="absolute content-stretch flex h-[18.341px] items-start left-0 top-0 w-[113.07px]" data-name="Bold Text">
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[20px] relative shrink-0 text-[#0d542b] text-[14px] text-nowrap">Handover Ready!</p>
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="absolute h-[40.012px] left-0 top-[24px] w-[204.289px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#016630] text-[14px] top-[-2px] w-[202px]">Capital Garden Villa (CGV-05-12) is ready for handover</p>
    </div>
  );
}

function Container23() {
  return (
    <div className="basis-0 grow h-[64.013px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <BoldText1 />
        <Paragraph7 />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-[236.26px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-start relative size-full">
        <Icon9 />
        <Container23 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#f3f4f6] h-[35.983px] relative rounded-[14px] shrink-0 w-[64.514px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#101828] text-[14px] text-center text-nowrap">Book</p>
      </div>
    </div>
  );
}

function CustomerHomeScreen4() {
  return (
    <div className="h-[64.013px] relative shrink-0 w-[308.762px]" data-name="CustomerHomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container24 />
        <Button8 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[64.013px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon8 />
      <CustomerHomeScreen4 />
    </div>
  );
}

function Alert1() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex flex-col h-[98.294px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[738.1px] w-[375.014px]" data-name="Alert">
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container25 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-[131.912px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">My Apartments</p>
      </div>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-[55.22px] size-[15.994px] top-[2.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9942 15.9942">
        <g id="Icon">
          <path d={svgPaths.p273c1530} id="Vector" stroke="var(--stroke-0, #2D3648)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[71.213px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[26.5px] text-[#2d3648] text-[14px] text-center text-nowrap top-[-2px] translate-x-[-50%]">View All</p>
        <Icon10 />
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex h-[27.994px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Button9 />
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-[#fef3c6] h-[19.97px] left-0 rounded-[3.84629e+07px] top-[3.74px] w-[52.353px]" data-name="Badge">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[7.99px] text-[#bb4d00] text-[12px] text-nowrap top-[-0.16px]">Paying</p>
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[320.74px] size-[19.988px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9883 19.9883">
        <g id="Icon">
          <path d={svgPaths.p2b5a5200} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute h-[23.982px] left-[15.99px] top-[15.99px] w-[340.733px]" data-name="Container">
      <Badge />
      <Icon11 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute content-stretch flex h-[23.982px] items-start left-[15.99px] top-[51.96px] w-[340.733px]" data-name="Heading 3">
      <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[16px]">The Metropole Residences</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="absolute h-[20.006px] left-[15.99px] top-[79.94px] w-[340.733px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] top-[-2px] w-[100px]">Unit TMR-12-08</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[15.994px] left-0 top-0 w-[114.592px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Total Value</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute content-stretch flex h-[23.982px] items-start left-0 top-[15.99px] w-[114.592px]" data-name="Paragraph">
      <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap">8.500.000.000 ₫</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[39.977px] relative shrink-0 w-[114.592px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph9 />
        <Paragraph10 />
      </div>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute h-[15.994px] left-0 top-0 w-[31.254px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[31.88px] text-[#6a7282] text-[12px] text-nowrap text-right top-[-2.15px] translate-x-[-100%]">Paid</p>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute h-[23.982px] left-0 top-[15.99px] w-[31.254px]" data-name="Paragraph">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[24px] left-[32px] text-[#00a63e] text-[16px] text-right top-[-3px] translate-x-[-100%] w-[32px]">65%</p>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[39.977px] relative shrink-0 w-[31.254px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Paragraph11 />
        <Paragraph12 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute content-stretch flex h-[39.977px] items-center justify-between left-[15.99px] top-[111.92px] w-[340.733px]" data-name="Container">
      <Container28 />
      <Container29 />
    </div>
  );
}

function CustomerHomeScreen5() {
  return (
    <div className="h-[167.895px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Container27 />
      <Heading2 />
      <Paragraph8 />
      <Container30 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white h-[170.187px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <CustomerHomeScreen5 />
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.994px] h-[214.176px] items-start left-0 px-[23.982px] py-0 top-[860.37px] w-[422.978px]" data-name="Container">
      <Container26 />
      <Card3 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-[100.694px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Bold',sans-serif] font-bold leading-[24px] relative shrink-0 text-[#101828] text-[16px] text-nowrap">Loyalty Status</p>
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

function CustomerHomeScreen6() {
  return (
    <div className="h-[23.982px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Heading5 />
          <Icon12 />
        </div>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[31.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.9885 31.9885">
        <g id="Icon">
          <path d={svgPaths.p7abb300} id="Vector" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d={svgPaths.p32244380} id="Vector_2" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
        </g>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[30.215px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[20px] relative shrink-0 text-[#364153] text-[14px] text-nowrap">Gold</p>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[46.586px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Platinum</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Text7 />
          <Text8 />
        </div>
      </div>
    </div>
  );
}

function Container33() {
  return <div className="bg-gradient-to-r from-[#ffb900] h-[7.988px] rounded-[3.84629e+07px] shrink-0 to-[#fe9a00] w-full" data-name="Container" />;
}

function Container34() {
  return (
    <div className="bg-[#e5e7eb] h-[7.988px] relative rounded-[3.84629e+07px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-0 pr-[91.022px] py-0 relative size-full">
          <Container33 />
        </div>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="basis-0 grow h-[31.988px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container32 />
        <Container34 />
      </div>
    </div>
  );
}

function CustomerHomeScreen7() {
  return (
    <div className="h-[31.988px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[11.982px] items-center relative size-full">
          <Icon13 />
          <Container35 />
        </div>
      </div>
    </div>
  );
}

function CustomerHomeScreen8() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-2.15px] w-[195px]">92.000.000 ₫ more to reach Platinum</p>
    </div>
  );
}

function Card4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[11.982px] h-[130.211px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[1098.53px] w-[375.014px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen6 />
      <CustomerHomeScreen7 />
      <CustomerHomeScreen8 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[27.994px] left-[23.98px] top-0 w-[183.352px]" data-name="Heading 2">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">Construction Updates</p>
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[23.982px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9824 23.9824">
        <g id="Icon">
          <path d={svgPaths.p279b0c00} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99853" />
          <path d={svgPaths.p38275800} id="Vector_2" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99853" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="bg-[#dbeafe] relative rounded-[10px] shrink-0 size-[47.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex h-[23.982px] items-start relative shrink-0 w-full" data-name="Heading 3">
      <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[24px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[16px]">75% Complete</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[40.012px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-0 text-[#4a5565] text-[14px] top-[-2px] w-[273px]">The Metropole Residences is progressing on schedule</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Last updated: Jan 10, 2026</p>
    </div>
  );
}

function Container37() {
  return (
    <div className="basis-0 grow h-[91.971px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Heading7 />
        <Paragraph13 />
        <Paragraph14 />
      </div>
    </div>
  );
}

function CustomerHomeScreen9() {
  return (
    <div className="h-[91.971px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[15.994px] items-start relative size-full">
        <Container36 />
        <Container37 />
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[126.252px] items-start left-[23.98px] pb-[1.146px] pl-[17.141px] pr-[17.14px] pt-[17.141px] rounded-[14px] top-[43.99px] w-[375.014px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen9 />
    </div>
  );
}

function Container38() {
  return (
    <div className="absolute h-[170.241px] left-0 top-[1252.73px] w-[422.978px]" data-name="Container">
      <Heading6 />
      <Card5 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[27.994px] relative shrink-0 w-[126.145px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[28px] left-0 text-[#101828] text-[18px] text-nowrap top-[-1.85px]">{`News & Events`}</p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="absolute left-[55.22px] size-[15.994px] top-[2.01px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9942 15.9942">
        <g id="Icon">
          <path d={svgPaths.p273c1530} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33285" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[20.006px] relative shrink-0 w-[71.213px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[20px] left-[26.5px] text-[#00289b] text-[14px] text-center text-nowrap top-[-2px] translate-x-[-50%]">View All</p>
        <Icon15 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex h-[27.994px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading8 />
      <Button10 />
    </div>
  );
}

function Image() {
  return (
    <div className="h-[63.995px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container40() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[63.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Image />
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#dbeafe] h-[19.97px] relative rounded-[3.84629e+07px] shrink-0 w-[45.798px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#1447e6] text-[12px] text-nowrap">News</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[65.123px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Jan 12, 2026</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex gap-[7.988px] h-[19.97px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge1 />
      <Text9 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="h-[20.006px] overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[20px] left-0 text-[#101828] text-[14px] top-[-2px] w-[210px]">CapitaLand Opens New Premium Showroom</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[31.988px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-2.15px] w-[230px]">Experience luxury living at our state-of-the-art showroom featuring the latest interior designs</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="basis-0 grow h-[79.953px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container41 />
        <Heading9 />
        <Paragraph15 />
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

function CustomerHomeScreen10() {
  return (
    <div className="h-[111.942px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.994px] px-[15.994px] relative size-full">
        <Container40 />
        <Container42 />
        <Icon16 />
      </div>
    </div>
  );
}

function Card6() {
  return (
    <div className="bg-white h-[114.234px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <CustomerHomeScreen10 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[31.988px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.9885 31.9885">
        <g id="Icon">
          <path d={svgPaths.p2facb680} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d="M5.33141 3.99856H5.34474" id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d="M29.3228 10.6628H29.3361" id="Vector_3" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d="M19.9928 2.6657H20.0061" id="Vector_4" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d="M29.3228 26.657H29.3361" id="Vector_5" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d={svgPaths.p2dde5200} id="Vector_6" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d={svgPaths.p153ebe80} id="Vector_7" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d={svgPaths.p3b4b66c0} id="Vector_8" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
          <path d={svgPaths.pa886900} id="Vector_9" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.6657" />
        </g>
      </svg>
    </div>
  );
}

function Container43() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[63.995px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(243, 232, 255) 0%, rgb(252, 231, 243) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-0 pr-[0.018px] py-0 relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#fef3c6] h-[19.97px] relative rounded-[3.84629e+07px] shrink-0 w-[45.887px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#bb4d00] text-[12px] text-nowrap">Event</p>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[65.123px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Jan 18, 2026</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex gap-[7.988px] h-[19.97px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge2 />
      <Text10 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="content-stretch flex h-[20.006px] items-start overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="basis-0 font-['Arimo:Bold',sans-serif] font-bold grow leading-[20px] min-h-px min-w-px relative shrink-0 text-[#101828] text-[14px]">VIP Customer Appreciation Day</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[31.988px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-2.15px] w-[219px]">Join us for an exclusive event with special offers and refreshments</p>
    </div>
  );
}

function Container45() {
  return (
    <div className="basis-0 grow h-[79.953px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container44 />
        <Heading10 />
        <Paragraph16 />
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

function CustomerHomeScreen11() {
  return (
    <div className="h-[111.942px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.994px] px-[15.994px] relative size-full">
        <Container43 />
        <Container45 />
        <Icon18 />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-white h-[114.234px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <CustomerHomeScreen11 />
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[63.995px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container46() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[63.995px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[#dbeafe] h-[19.97px] relative rounded-[3.84629e+07px] shrink-0 w-[45.798px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[#1447e6] text-[12px] text-nowrap">News</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[58.657px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#6a7282] text-[12px] text-nowrap top-[-2.15px]">Jan 8, 2026</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex gap-[7.988px] h-[19.97px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge3 />
      <Text11 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="h-[20.006px] overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[20px] left-0 text-[#101828] text-[14px] top-[-2px] w-[171px]">New Smart Home Features Launched</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[31.988px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-0 text-[#4a5565] text-[12px] top-[-2.15px] w-[227px]">Discover the latest smart home technology integrated into all new units</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="basis-0 grow h-[79.953px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-start relative size-full">
        <Container47 />
        <Heading11 />
        <Paragraph17 />
      </div>
    </div>
  );
}

function Icon19() {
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

function CustomerHomeScreen12() {
  return (
    <div className="h-[111.942px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.994px] px-[15.994px] relative size-full">
        <Container46 />
        <Container48 />
        <Icon19 />
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-white h-[114.234px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.146px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.146px] relative size-full">
        <CustomerHomeScreen12 />
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[366.667px] items-start relative shrink-0 w-full" data-name="Container">
      <Card6 />
      <Card7 />
      <Card8 />
    </div>
  );
}

function Container50() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.994px] h-[410.656px] items-start left-0 px-[23.982px] py-0 top-[1446.95px] w-[422.978px]" data-name="Container">
      <Container39 />
      <Container49 />
    </div>
  );
}

function CustomerHomeScreen13() {
  return (
    <div className="absolute h-[1937.594px] left-0 top-0 w-[422.978px]" data-name="CustomerHomeScreen" style={{ backgroundImage: "linear-gradient(rgb(249, 250, 251) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Container4 />
      <Card1 />
      <Alert />
      <Container22 />
      <Alert1 />
      <Container31 />
      <Card4 />
      <Container38 />
      <Container50 />
    </div>
  );
}

function Icon20() {
  return (
    <div className="h-[21.987px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[12.5%] left-[37.5%] right-[37.5%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-11.11%_-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.32905 10.0774">
            <path d={svgPaths.p2073ea00} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83226" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_12.5%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.26%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3226 19.2392">
            <path d={svgPaths.p2eca79b0} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.83226" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0 size-[21.987px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[32.974px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Bold',sans-serif] font-bold leading-[16px] left-[16px] text-[#00289b] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Home</p>
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-[63.995px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.995px] items-center justify-center pb-[0.999px] pt-0 px-0 relative size-full">
        <Container51 />
        <Text12 />
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-1/2 left-[41.67%] right-[41.67%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99708 1.66569">
            <path d="M0.832846 0.832846H4.16423" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[33.33%_41.67%_66.67%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99708 1.66569">
            <path d="M0.832846 0.832846H4.16423" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[66.67%_41.67%_12.5%_41.67%]" data-name="Vector">
        <div className="absolute inset-[-20%_-25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.99708 5.82992">
            <path d={svgPaths.p10cc7fd0} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_8.33%_12.5%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3226 13.3255">
            <path d={svgPaths.p3f93e500} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[12.5%] left-1/4 right-1/4 top-[12.5%]" data-name="Vector">
        <div className="absolute inset-[-5.56%_-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6598 16.6569">
            <path d={svgPaths.p36801300} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[64.013px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[32px] text-[#6a7282] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Apartments</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-[87.977px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-center justify-center relative size-full">
        <Container52 />
        <Text13 />
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[53.71%_29.17%_8.34%_29.18%]" data-name="Vector">
        <div className="absolute inset-[-10.98%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.99148 9.2525">
            <path d={svgPaths.p28174400} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6598 11.6598">
            <path d={svgPaths.p3bdf6180} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon22 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[38.938px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[19.5px] text-[#6a7282] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Loyalty</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-[63.995px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-center justify-center relative size-full">
        <Container53 />
        <Text14 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute h-[15.994px] left-[16.64px] top-[31.97px] w-[30.699px]" data-name="Text">
      <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[15px] text-[#6a7282] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Inbox</p>
    </div>
  );
}

function Icon23() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[87.5%_42.78%_8.33%_42.78%]" data-name="Vector">
        <div className="absolute inset-[-100.03%_-28.87%_-100.01%_-28.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.55095 2.4986">
            <path d={svgPaths.p30791a20} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_29.17%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6566 14.1584">
            <path d={svgPaths.p1eb37c80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[19.988px] top-0" data-name="Container">
      <Icon23 />
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute bg-[#fb2c36] content-stretch flex items-center justify-center left-[3.99px] rounded-[3.84629e+07px] size-[19.988px] top-[-3.99px]" data-name="Text">
      <p className="font-['Arimo:Regular',sans-serif] font-normal leading-[16px] relative shrink-0 text-[12px] text-center text-nowrap text-white">2</p>
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute left-[21.99px] size-[19.988px] top-[7.99px]" data-name="Container">
      <Container54 />
      <Text16 />
    </div>
  );
}

function Button14() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-[63.995px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text15 />
        <Container55 />
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="h-[19.988px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[62.5%_20.83%_12.5%_20.83%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3255 6.66277">
            <path d={svgPaths.p1efb400} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_33.33%_54.17%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32846 8.32846">
            <path d={svgPaths.p32dae780} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66569" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="relative shrink-0 size-[19.988px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[15.994px] relative shrink-0 w-[44.812px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arimo:Regular',sans-serif] font-normal leading-[16px] left-[22px] text-[#6a7282] text-[12px] text-center text-nowrap top-[-2.15px] translate-x-[-50%]">Account</p>
      </div>
    </div>
  );
}

function Button15() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-[68.777px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.994px] items-center justify-center relative size-full">
        <Container56 />
        <Text17 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="h-[55.953px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[7.415px] pr-[7.433px] py-0 relative size-full">
          <Button11 />
          <Button12 />
          <Button13 />
          <Button14 />
          <Button15 />
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[57.099px] items-start left-0 pb-0 pt-[1.146px] px-0 top-[898.9px] w-[422.978px]" data-name="BottomNav">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-[1.146px_0px_0px] border-solid inset-0 pointer-events-none" />
      <Container57 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-white relative size-full" data-name="Mobile Customer App Prototype">
      <CustomerHomeScreen13 />
      <BottomNav />
    </div>
  );
}