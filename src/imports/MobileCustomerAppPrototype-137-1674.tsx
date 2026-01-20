import svgPaths from "./svg-lwvvggwrqg";
import imgImage from "figma:asset/49a604da1503a786db70da4e625a0377dc29b41a.png";
import imgImage1 from "figma:asset/9ff45593f14658fc6bfef5c2a7d8986c65d4a19a.png";

function Paragraph() {
  return (
    <div className="content-stretch flex h-[20.001px] items-start relative shrink-0 w-full" data-name="Paragraph">
      <p className="css-4hzbpn flex-[1_0_0] font-['Arial:Regular',sans-serif] leading-[20px] min-h-px min-w-px not-italic relative text-[#6a7282] text-[14px]">Welcome 👋</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex h-[32.001px] items-start relative shrink-0 w-full" data-name="Heading 1">
      <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[32px] not-italic relative shrink-0 text-[#101828] text-[24px]">Nguyễn Văn An</p>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.982px] h-[55.984px] items-start left-0 top-0 w-[175.466px]" data-name="Container">
      <Paragraph />
      <Heading />
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[7.98px] size-[23.983px] top-[7.98px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9829 23.9829">
        <g id="Icon">
          <path d={svgPaths.p834dc00} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p3f6c7600} id="Vector_2" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
        </g>
      </svg>
    </div>
  );
}

function Text() {
  return <div className="absolute bg-[#ff1e28] left-[27.98px] rounded-[38694900px] size-[7.982px] top-[3.98px]" data-name="Text" />;
}

function Button() {
  return (
    <div className="absolute left-[288.03px] rounded-[38694900px] size-[39.947px] top-0" data-name="Button">
      <Icon />
      <Text />
    </div>
  );
}

function Container1() {
  return (
    <div className="h-[55.984px] relative shrink-0 w-full" data-name="Container">
      <Container />
      <Button />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[97.589px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.9)]">Your Total Asset</p>
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[55.73px] size-[13.983px] top-[8.14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9825 13.9825">
        <g id="Icon">
          <path d={svgPaths.p3ef54100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] h-[30.271px] relative rounded-[38694900px] shrink-0 w-[82.85px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.153px] border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[38694900px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-[31.64px] not-italic text-[12px] text-center text-white top-[4.98px] translate-x-[-50%] w-[37px]">2 units</p>
        <Icon1 />
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="h-[15.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[20.84%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.6514 10.6542">
            <path d={svgPaths.p2d39b400} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.32753 5.32753">
            <path d={svgPaths.p19a4a00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="relative rounded-[38694900px] shrink-0 size-[27.947px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[5.982px] px-[5.982px] relative size-full">
        <Icon2 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="h-[30.271px] relative shrink-0 w-[118.779px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.982px] items-center relative size-full">
        <Button1 />
        <Button2 />
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex h-[30.271px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph1 />
      <Container2 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[36.001px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[36px] left-0 not-italic text-[30px] text-white top-[-3.31px]">20.800.000.000 ₫</p>
    </div>
  );
}

function CustomerHomeScreen() {
  return (
    <div className="h-[122.203px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex flex-col gap-[11.982px] items-start pb-0 pt-[19.983px] px-[19.983px] relative size-full">
        <Container3 />
        <Heading1 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="h-[124.509px] relative rounded-[14px] shrink-0 w-full" data-name="Card" style={{ backgroundImage: "linear-gradient(rgb(0, 40, 155) 0%, rgb(0, 75, 181) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <CustomerHomeScreen />
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[23.983px] h-[276.443px] items-start left-0 pb-0 pt-[47.984px] px-[23.983px] top-0 w-[375.942px]" data-name="Container">
      <Container1 />
      <Card />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-[100.725px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">Loyalty Status</p>
      </div>
    </div>
  );
}

function Icon3() {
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

function CustomerHomeScreen1() {
  return (
    <div className="content-stretch flex h-[24.001px] items-center justify-between relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Heading2 />
      <Icon3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[31.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.9832 31.9832">
        <g id="Icon">
          <path d={svgPaths.p98094c0} id="Vector" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d={svgPaths.p180de280} id="Vector_2" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
        </g>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[30.217px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#364153] text-[14px]">Gold</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[46.614px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Platinum</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Text1 />
          <Text2 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return <div className="bg-gradient-to-r from-[#ffb900] h-[7.982px] rounded-[38694900px] shrink-0 to-[#fe9a00] w-full" data-name="Container" />;
}

function Container7() {
  return (
    <div className="bg-[#e5e7eb] h-[7.982px] relative rounded-[38694900px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pl-0 pr-[76.597px] py-0 relative size-full">
          <Container6 />
        </div>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px] w-[195px]">92.000.000 ₫ more to reach Platinum</p>
    </div>
  );
}

function Container8() {
  return (
    <div className="flex-[1_0_0] h-[51.948px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Container5 />
        <Container7 />
        <Paragraph2 />
      </div>
    </div>
  );
}

function CustomerHomeScreen2() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[69.084px] items-center pb-[1.153px] pt-0 px-0 relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Icon4 />
      <Container8 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[64.867px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">My Profile</p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.pcabe700} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p1ae91770} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.ped6d880} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p2d7def00} id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M17.4849 17.4849V17.4932" id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p33dfa1e0} id="Vector_6" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M2.49784 9.99137H2.50617" id="Vector_7" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 2.49784H9.99969" id="Vector_8" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 13.3218V13.3301" id="Vector_9" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M13.3218 9.99137H14.1544" id="Vector_10" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M17.4849 9.99137V9.99969" id="Vector_11" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 17.4849V16.6523" id="Vector_12" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-white relative rounded-[10px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[31.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[31.983px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start justify-between relative size-full">
        <Heading3 />
        <Container9 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[15.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g id="Icon">
          <path d={svgPaths.p23b4bf00} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d={svgPaths.p1bf01a00} id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
      </svg>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[96.004px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px]">Nguyễn Văn An</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[20.001px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon6 />
      <Text3 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[15.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g clipPath="url(#clip0_137_1769)" id="Icon">
          <path d={svgPaths.p2e7b2d80} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
          <path d="M1.33188 6.65943H14.6507" id="Vector_2" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
        <defs>
          <clipPath id="clip0_137_1769">
            <rect fill="white" height="15.9826" width="15.9826" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[68.633px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px]">034****342</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[20.001px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon7 />
      <Text4 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[15.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g clipPath="url(#clip0_137_1766)" id="Icon">
          <path d={svgPaths.p1a677000} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
        <defs>
          <clipPath id="clip0_137_1766">
            <rect fill="white" height="15.9826" width="15.9826" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[104.112px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px]">+84 912 345 678</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[20.001px] items-center relative shrink-0 w-full" data-name="Container">
      <Icon8 />
      <Text5 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col gap-[7.982px] h-[75.967px] items-start relative shrink-0 w-full" data-name="Container">
      <Container11 />
      <Container12 />
      <Container13 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[13.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9825 13.9825">
        <g id="Icon">
          <path d={svgPaths.p7d8d1f0} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d={svgPaths.p1dbfcd00} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d={svgPaths.p7f39e00} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d={svgPaths.p1ebb7740} id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M12.2347 12.2347V12.2405" id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d={svgPaths.p215d76c0} id="Vector_6" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M1.74781 6.99125H1.75364" id="Vector_7" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M6.99125 1.74781H6.99708" id="Vector_8" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M6.99125 9.32167V9.3275" id="Vector_9" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M9.32167 6.99125H9.90428" id="Vector_10" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M12.2347 6.99125V6.99708" id="Vector_11" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
          <path d="M6.99125 12.2347V11.6521" id="Vector_12" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16521" />
        </g>
      </svg>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[163.231px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#00289b] text-[12px] top-[-2.15px]">Tap to show your personal QR</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[25.136px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-solid border-t-[1.153px] inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7.982px] items-center justify-center pb-0 pt-[1.153px] px-0 relative size-full">
          <Icon9 />
          <Paragraph3 />
        </div>
      </div>
    </div>
  );
}

function CustomerHomeScreen3() {
  return (
    <div className="h-[189.016px] relative rounded-[16px] shrink-0 w-full" data-name="CustomerHomeScreen" style={{ backgroundImage: "linear-gradient(147.236deg, rgb(249, 250, 251) 0%, rgb(243, 244, 246) 100%)" }}>
      <div className="content-stretch flex flex-col gap-[11.982px] items-start pb-0 pt-[15.983px] px-[15.983px] relative size-full">
        <Container10 />
        <Container14 />
        <Container15 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[11.982px] h-[344.337px] items-start left-[23.98px] pb-[1.153px] pt-[17.136px] px-[17.136px] rounded-[14px] top-[276.44px] w-[327.976px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen1 />
      <CustomerHomeScreen2 />
      <CustomerHomeScreen3 />
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_137_1758)" id="Icon">
          <path d={svgPaths.p34cb7080} id="Vector" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 7.49353V10.824" id="Vector_2" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d="M9.99137 14.1544H9.99969" id="Vector_3" stroke="var(--stroke-0, #FE9A00)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_137_1758">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function BoldText() {
  return (
    <div className="absolute h-[18.451px] left-0 top-0 w-[125.176px]" data-name="Bold Text">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#7b3306] text-[14px] top-[-2px] w-[126px]">Payment Due Soon</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[20.001px] left-0 top-[23.98px] w-[191.124px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#7b3306] text-[14px] top-[-2px] w-[190px]">Final Payment: 1.275.000.000 ₫</p>
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] h-[43.984px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <BoldText />
        <Paragraph4 />
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[35.983px] relative rounded-[14px] shrink-0 w-[62.633px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#382c25] text-[14px] text-center">View</p>
      </div>
    </div>
  );
}

function CustomerHomeScreen4() {
  return (
    <div className="h-[43.984px] relative shrink-0 w-[261.74px]" data-name="CustomerHomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container16 />
        <Button3 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[43.984px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon10 />
      <CustomerHomeScreen4 />
    </div>
  );
}

function Alert() {
  return (
    <div className="absolute bg-[#fffbeb] content-stretch flex flex-col h-[78.255px] items-start left-[23.98px] pb-[1.153px] pt-[17.136px] px-[17.136px] rounded-[14px] top-[644.76px] w-[327.976px]" data-name="Alert">
      <div aria-hidden="true" className="absolute border-[#fee685] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container17 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_137_1754)" id="Icon">
          <path d={svgPaths.p10990000} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p3beb900} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_137_1754">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative rounded-[38694900px] shrink-0 size-[39.983px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(5, 223, 114) 0%, rgb(0, 166, 62) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-[128.131px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">CCCD đã xác thực</p>
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#dcfce7] h-[19.965px] relative rounded-[38694900px] shrink-0 w-[79.769px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#008236] text-[12px]">Đã xác thực</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[24.001px] items-center relative shrink-0 w-full" data-name="Container">
      <Heading4 />
      <Badge />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px]">Tài khoản của bạn đã được xác minh</p>
    </div>
  );
}

function Container20() {
  return (
    <div className="flex-[1_0_0] h-[43.984px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Container19 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function CustomerHomeScreen5() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[43.984px] items-center relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Container18 />
      <Container20 />
    </div>
  );
}

function Card2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[78.255px] items-start left-[23.98px] pb-[1.153px] pt-[17.136px] px-[17.136px] rounded-[14px] top-[747px] w-[327.976px]" data-name="Card" style={{ backgroundImage: "linear-gradient(166.58deg, rgb(240, 253, 244) 0%, rgb(236, 253, 245) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen5 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">Discover</p>
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[27.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.983 27.983">
        <g id="Icon">
          <path d={svgPaths.p1e2b8900} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p2b9a1300} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M11.6596 10.4936H9.32768" id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M18.6554 15.1575H9.32768" id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M18.6554 19.8213H9.32768" id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.984px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon12 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[14.992px] relative shrink-0 w-[51.786px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[15px] left-[26px] not-italic text-[#101828] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Contracts</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[78.958px] items-center left-0 top-0 w-[57.426px]" data-name="Button">
      <Container21 />
      <Text6 />
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[27.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.983 27.983">
        <g id="Icon">
          <path d={svgPaths.p1bb03840} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p27095080} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p1c04c600} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p29484140} id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
        </g>
      </svg>
    </div>
  );
}

function Container22() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.984px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[14.992px] relative shrink-0 w-[35.082px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[15px] left-[18.5px] not-italic text-[#101828] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Events</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[78.958px] items-center left-[73.41px] top-0 w-[57.444px]" data-name="Button">
      <Container22 />
      <Text7 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="relative shrink-0 size-[27.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.983 27.983">
        <g id="Icon">
          <path d={svgPaths.pd7ccc00} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p28956680} id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p732f300} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M11.6596 6.99576H16.3234" id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M11.6596 11.6596H16.3234" id="Vector_5" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M11.6596 16.3234H16.3234" id="Vector_6" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M11.6596 20.9873H16.3234" id="Vector_7" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
        </g>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.984px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon14 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[14.992px] relative shrink-0 w-[43.155px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[15px] left-[22px] not-italic text-[#101828] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Projects</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[78.958px] items-center left-[146.83px] top-0 w-[57.444px]" data-name="Button">
      <Container23 />
      <Text8 />
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[27.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.983 27.983">
        <g id="Icon">
          <path d="M9.32768 2.33192V6.99576" id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M18.6554 2.33192V6.99576" id="Vector_2" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d={svgPaths.p133f2300} id="Vector_3" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
          <path d="M3.49788 11.6596H24.4852" id="Vector_4" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.33192" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative rounded-[16px] shrink-0 size-[55.984px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgba(0, 40, 155, 0.1) 0%, rgba(0, 40, 155, 0.05) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[14.992px] relative shrink-0 w-[54.633px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[15px] left-[27px] not-italic text-[#101828] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Book Visit</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7.982px] h-[78.958px] items-center left-[220.26px] top-0 w-[57.444px]" data-name="Button">
      <Container24 />
      <Text9 />
    </div>
  );
}

function CustomerHomeScreen6() {
  return (
    <div className="h-[78.958px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white h-[129.23px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start pb-[1.153px] pt-[25.136px] px-[25.136px] relative size-full">
        <CustomerHomeScreen6 />
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[173.214px] items-start left-0 px-[23.983px] py-0 top-[849.24px] w-[375.942px]" data-name="Container">
      <Heading5 />
      <Card3 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g clipPath="url(#clip0_87_1462)" id="Icon">
          <path d={svgPaths.p3e948780} id="Vector" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p3211cf00} id="Vector_2" stroke="var(--stroke-0, #00C950)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
        <defs>
          <clipPath id="clip0_87_1462">
            <rect fill="white" height="19.9827" width="19.9827" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p304b68c0} id="Vector" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p19570080} id="Vector_2" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          <path d={svgPaths.p2d010b50} id="Vector_3" stroke="var(--stroke-0, #00A63E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function BoldText1() {
  return (
    <div className="absolute content-stretch flex h-[18.451px] items-start left-0 top-0 w-[113.103px]" data-name="Bold Text">
      <p className="css-ew64yg font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#0d542b] text-[14px]">Handover Ready!</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[60.002px] left-0 top-[23.98px] w-[154.979px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#016630] text-[14px] top-[-2px] w-[149px]">Capital Garden Villa (CGV-05-12) is ready for handover</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="flex-[1_0_0] h-[83.985px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <BoldText1 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[83.985px] relative shrink-0 w-[186.944px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[11.982px] items-start relative size-full">
        <Icon17 />
        <Container26 />
      </div>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-white h-[38.272px] relative rounded-[14px] shrink-0 w-[66.813px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#90533a] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[17.153px] py-[9.153px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#90533a] text-[14px] text-center">Book</p>
      </div>
    </div>
  );
}

function CustomerHomeScreen7() {
  return (
    <div className="h-[83.985px] relative shrink-0 w-[261.74px]" data-name="CustomerHomeScreen">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container27 />
        <Button8 />
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[83.985px] items-start relative shrink-0 w-full" data-name="Container">
      <Icon16 />
      <CustomerHomeScreen7 />
    </div>
  );
}

function Alert1() {
  return (
    <div className="absolute bg-[#f0fdf4] content-stretch flex flex-col h-[118.257px] items-start left-[23.98px] pb-[1.153px] pt-[17.136px] px-[17.136px] rounded-[14px] top-[1046.44px] w-[327.976px]" data-name="Alert">
      <div aria-hidden="true" className="absolute border-[#b9f8cf] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Container28 />
    </div>
  );
}

function Heading6() {
  return (
    <div className="h-[56.002px] relative shrink-0 w-[195.431px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px] w-[173px]">Refundable Booking Forms</p>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="bg-[#fef3c6] h-[35.965px] relative rounded-[38694900px] shrink-0 w-[63.011px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[16px] left-[7.98px] not-italic text-[#bb4d00] text-[12px] top-[-0.17px] w-[46px]">2 pending</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute content-stretch flex gap-[7.982px] h-[56.002px] items-center left-0 top-0 w-[266.424px]" data-name="Container">
      <Heading6 />
      <Text10 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-[47.86px] size-[13.694px] top-[12px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6942 13.6942">
        <g id="Icon">
          <path d={svgPaths.pbb32d80} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.14118" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[40.002px] left-[266.42px] top-[8px] w-[61.552px]" data-name="Button">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-[22.09px] not-italic text-[#00289b] text-[14px] text-center top-[-2px] translate-x-[-50%] w-[31px]">View All</p>
      <Icon18 />
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[56.002px] relative shrink-0 w-full" data-name="Container">
      <Container29 />
      <Button9 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[23.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9829 23.9829">
        <g id="Icon">
          <path d={svgPaths.p2e12cb00} id="Vector" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p27d9c500} id="Vector_2" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p4f8f300} id="Vector_3" stroke="var(--stroke-0, #E17100)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
        </g>
      </svg>
    </div>
  );
}

function Container31() {
  return (
    <div className="bg-[#fef3c6] relative rounded-[10px] shrink-0 size-[47.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="h-[48.002px] relative shrink-0 w-[84.922px]" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px] w-[61px]">Booking Forms</p>
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#fef3c6] h-[35.965px] relative rounded-[38694900px] shrink-0 w-[100.869px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#bb4d00] text-[12px]">2 pending signature</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[48.002px] items-center relative shrink-0 w-full" data-name="Container">
      <Heading7 />
      <Badge1 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[40.002px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] top-[-2px] w-[162px]">Review and sign your refundable booking forms</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px] w-[132px]">Total forms: 3 • Signed: 1</p>
    </div>
  );
}

function Container33() {
  return (
    <div className="flex-[1_0_0] h-[119.968px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.982px] items-start relative size-full">
        <Container32 />
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Icon20() {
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

function CustomerHomeScreen8() {
  return (
    <div className="content-stretch flex gap-[15.983px] h-[119.968px] items-start relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Container31 />
      <Container33 />
      <Icon20 />
    </div>
  );
}

function Card4() {
  return (
    <div className="bg-white h-[154.24px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <CustomerHomeScreen8 />
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[226.225px] items-start left-0 px-[23.983px] py-0 top-[1188.68px] w-[375.942px]" data-name="Container">
      <Container30 />
      <Card4 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[131.861px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">My Apartments</p>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="absolute left-[55.23px] size-[15.983px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g id="Icon">
          <path d={svgPaths.p3d210a80} id="Vector" stroke="var(--stroke-0, #2D3648)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[71.21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[26.5px] not-italic text-[#2d3648] text-[14px] text-center top-[-2px] translate-x-[-50%]">View All</p>
        <Icon21 />
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Heading8 />
          <Button10 />
        </div>
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="absolute bg-[#fef3c6] h-[19.965px] left-0 rounded-[38694900px] top-[4.94px] w-[52.344px]" data-name="Badge">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[7.98px] not-italic text-[#bb4d00] text-[12px] top-[-0.17px]">Paying</p>
    </div>
  );
}

function Icon22() {
  return (
    <div className="absolute left-[273.72px] size-[19.983px] top-0" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9827 19.9827">
        <g id="Icon">
          <path d={svgPaths.p238c4340} id="Vector" stroke="var(--stroke-0, #99A1AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
        </g>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute h-[24.902px] left-[15.98px] top-[15.98px] w-[293.705px]" data-name="Container">
      <Badge2 />
      <Icon22 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[24.001px] left-[15.98px] top-[52.87px] w-[293.705px]" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">The Metropole Residences</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[20.001px] left-[15.98px] top-[80.85px] w-[293.705px]" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] top-[-2px] w-[100px]">Unit TMR-12-08</p>
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Total Value</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">8.500.000.000 ₫</p>
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[40.002px] relative shrink-0 w-[114.617px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph10 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[31.88px] not-italic text-[#6a7282] text-[12px] text-right top-[-2.15px] translate-x-[-100%]">Paid</p>
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[24px] left-[32px] not-italic text-[#00a63e] text-[16px] text-right top-[-1.85px] translate-x-[-100%] w-[32px]">65%</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[40.002px] relative shrink-0 w-[31.262px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph12 />
        <Paragraph13 />
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute content-stretch flex h-[40.002px] items-center justify-between left-[15.98px] top-[112.83px] w-[293.705px]" data-name="Container">
      <Container37 />
      <Container38 />
    </div>
  );
}

function CustomerHomeScreen9() {
  return (
    <div className="h-[168.817px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Container36 />
      <Heading9 />
      <Paragraph9 />
      <Container39 />
    </div>
  );
}

function Card5() {
  return (
    <div className="bg-white h-[171.124px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <CustomerHomeScreen9 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[215.107px] items-start left-0 px-[23.983px] py-0 top-[1438.88px] w-[375.942px]" data-name="Container">
      <Container35 />
      <Card5 />
    </div>
  );
}

function Heading10() {
  return (
    <div className="absolute h-[28.001px] left-[23.98px] top-0 w-[183.286px]" data-name="Heading 2">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">Construction Updates</p>
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[23.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.9829 23.9829">
        <g id="Icon">
          <path d={svgPaths.p1ccbf600} id="Vector" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
          <path d={svgPaths.p2bd11800} id="Vector_2" stroke="var(--stroke-0, #155DFC)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99857" />
        </g>
      </svg>
    </div>
  );
}

function Container41() {
  return (
    <div className="bg-[#dbeafe] relative rounded-[10px] shrink-0 size-[47.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon23 />
      </div>
    </div>
  );
}

function Heading11() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px]">75% Complete</p>
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[40.002px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#4a5565] text-[14px] top-[-2px] w-[177px]">The Metropole Residences is progressing on schedule</p>
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Last updated: Jan 10, 2026</p>
    </div>
  );
}

function Container42() {
  return (
    <div className="flex-[1_0_0] h-[91.967px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Heading11 />
        <Paragraph14 />
        <Paragraph15 />
      </div>
    </div>
  );
}

function Icon24() {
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

function CustomerHomeScreen10() {
  return (
    <div className="content-stretch flex gap-[15.983px] h-[91.967px] items-start relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <Container41 />
      <Container42 />
      <Icon24 />
    </div>
  );
}

function Card6() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[126.239px] items-start left-[23.98px] pb-[1.153px] pt-[17.136px] px-[17.136px] rounded-[14px] top-[43.98px] w-[327.976px]" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <CustomerHomeScreen10 />
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute h-[170.223px] left-0 top-[1677.97px] w-[375.942px]" data-name="Container">
      <Heading10 />
      <Card6 />
    </div>
  );
}

function Heading12() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[126.113px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px]">{`News & Events`}</p>
      </div>
    </div>
  );
}

function Icon25() {
  return (
    <div className="absolute left-[55.23px] size-[15.983px] top-[2px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.9826 15.9826">
        <g id="Icon">
          <path d={svgPaths.p3d210a80} id="Vector" stroke="var(--stroke-0, #00289B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33188" />
        </g>
      </svg>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[71.21px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[20px] left-[26.5px] not-italic text-[#00289b] text-[14px] text-center top-[-2px] translate-x-[-50%]">View All</p>
        <Icon25 />
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Heading12 />
          <Button11 />
        </div>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="h-[63.984px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container45() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[63.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Image />
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[#dbeafe] h-[19.965px] relative rounded-[38694900px] shrink-0 w-[45.786px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#1447e6] text-[12px]">News</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[65.138px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Jan 12, 2026</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[19.965px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge3 />
      <Text11 />
    </div>
  );
}

function Heading13() {
  return (
    <div className="h-[20.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[149px]">CapitaLand Opens New Premium Showroom</p>
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="h-[32.001px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px] w-[186px]">Experience luxury living at our state-of-the-art showroom featuring the latest interior designs</p>
    </div>
  );
}

function Container47() {
  return (
    <div className="flex-[1_0_0] h-[79.931px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Container46 />
        <Heading13 />
        <Paragraph16 />
      </div>
    </div>
  );
}

function Icon26() {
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

function CustomerHomeScreen11() {
  return (
    <div className="h-[111.896px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.983px] px-[15.983px] relative size-full">
        <Container45 />
        <Container47 />
        <Icon26 />
      </div>
    </div>
  );
}

function Card7() {
  return (
    <div className="bg-white h-[114.202px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <CustomerHomeScreen11 />
      </div>
    </div>
  );
}

function Icon27() {
  return (
    <div className="relative shrink-0 size-[31.983px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.9832 31.9832">
        <g id="Icon">
          <path d={svgPaths.p34cba680} id="Vector" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d="M5.33053 3.9979H5.34386" id="Vector_2" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d="M29.3179 10.6611H29.3312" id="Vector_3" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d="M19.9895 2.66527H20.0028" id="Vector_4" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d="M29.3179 26.6527H29.3312" id="Vector_5" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d={svgPaths.p1b088380} id="Vector_6" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d={svgPaths.p3ccdcc80} id="Vector_7" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d={svgPaths.p19a91c00} id="Vector_8" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
          <path d={svgPaths.p22b39130} id="Vector_9" stroke="var(--stroke-0, #9810FA)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.66527" />
        </g>
      </svg>
    </div>
  );
}

function Container48() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[63.984px]" data-name="Container" style={{ backgroundImage: "linear-gradient(135deg, rgb(243, 232, 255) 0%, rgb(252, 231, 243) 100%)" }}>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon27 />
      </div>
    </div>
  );
}

function Badge4() {
  return (
    <div className="bg-[#fef3c6] h-[19.965px] relative rounded-[38694900px] shrink-0 w-[45.876px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#bb4d00] text-[12px]">Event</p>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[65.138px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Jan 18, 2026</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[19.965px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge4 />
      <Text12 />
    </div>
  );
}

function Heading14() {
  return (
    <div className="h-[20.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[172px]">VIP Customer Appreciation Day</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="h-[32.001px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px] w-[180px]">Join us for an exclusive event with special offers and refreshments</p>
    </div>
  );
}

function Container50() {
  return (
    <div className="flex-[1_0_0] h-[79.931px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Container49 />
        <Heading14 />
        <Paragraph17 />
      </div>
    </div>
  );
}

function Icon28() {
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

function CustomerHomeScreen12() {
  return (
    <div className="h-[111.896px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.983px] px-[15.983px] relative size-full">
        <Container48 />
        <Container50 />
        <Icon28 />
      </div>
    </div>
  );
}

function Card8() {
  return (
    <div className="bg-white h-[114.202px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <CustomerHomeScreen12 />
      </div>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[63.984px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container51() {
  return (
    <div className="bg-[#f3f4f6] relative rounded-[10px] shrink-0 size-[63.984px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Image1 />
      </div>
    </div>
  );
}

function Badge5() {
  return (
    <div className="bg-[#dbeafe] h-[19.965px] relative rounded-[38694900px] shrink-0 w-[45.786px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[8px] py-[2px] relative size-full">
        <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[#1447e6] text-[12px]">News</p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[58.669px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px]">Jan 8, 2026</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex gap-[7.982px] h-[19.965px] items-center relative shrink-0 w-full" data-name="Container">
      <Badge5 />
      <Text13 />
    </div>
  );
}

function Heading15() {
  return (
    <div className="h-[20.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute css-4hzbpn font-['Arial:Bold',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[171px]">New Smart Home Features Launched</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="h-[32.001px] overflow-clip relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute css-4hzbpn font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#4a5565] text-[12px] top-[-2.15px] w-[182px]">Discover the latest smart home technology integrated into all new units</p>
    </div>
  );
}

function Container53() {
  return (
    <div className="flex-[1_0_0] h-[79.931px] min-h-px min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Container52 />
        <Heading15 />
        <Paragraph18 />
      </div>
    </div>
  );
}

function Icon29() {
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

function CustomerHomeScreen13() {
  return (
    <div className="h-[111.896px] relative shrink-0 w-full" data-name="CustomerHomeScreen">
      <div className="content-stretch flex gap-[11.982px] items-start pb-0 pt-[15.983px] px-[15.983px] relative size-full">
        <Container51 />
        <Container53 />
        <Icon29 />
      </div>
    </div>
  );
}

function Card9() {
  return (
    <div className="bg-white h-[114.202px] relative rounded-[14px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col items-start p-[1.153px] relative size-full">
        <CustomerHomeScreen13 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[366.572px] items-start relative shrink-0 w-full" data-name="Container">
      <Card7 />
      <Card8 />
      <Card9 />
    </div>
  );
}

function Container55() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] h-[410.556px] items-start left-0 px-[23.983px] py-0 top-[1872.18px] w-[375.942px]" data-name="Container">
      <Container44 />
      <Container54 />
    </div>
  );
}

function CustomerHomeScreen14() {
  return (
    <div className="absolute h-[2362.719px] left-0 top-0 w-[375.942px]" data-name="CustomerHomeScreen" style={{ backgroundImage: "linear-gradient(rgb(249, 250, 251) 0%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }}>
      <Container4 />
      <Card1 />
      <Alert />
      <Card2 />
      <Container25 />
      <Alert1 />
      <Container34 />
      <Container40 />
      <Container43 />
      <Container55 />
    </div>
  );
}

function Icon30() {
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

function Container56() {
  return (
    <div className="relative shrink-0 size-[21.981px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon30 />
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[32.992px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Bold',sans-serif] leading-[16px] left-[16px] not-italic text-[#90533a] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Home</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[63.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[2.983px] items-center justify-center pb-[0.999px] pt-0 px-0 relative size-full">
        <Container56 />
        <Text14 />
      </div>
    </div>
  );
}

function Icon31() {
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

function Container57() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon31 />
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[64.02px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[32px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Apartments</p>
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[87.985px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container57 />
        <Text15 />
      </div>
    </div>
  );
}

function Icon32() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[53.71%_29.17%_8.34%_29.18%]" data-name="Vector">
        <div className="absolute inset-[-10.98%_-10%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.9887 9.24992">
            <path d={svgPaths.p23939c84} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-[41.67%] left-1/4 right-1/4 top-[8.33%]" data-name="Vector">
        <div className="absolute inset-[-8.33%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6566 11.6566">
            <path d={svgPaths.p3d3ae500} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon32 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[38.956px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[19.5px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Loyalty</p>
      </div>
    </div>
  );
}

function Button14() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[63.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container58 />
        <Text16 />
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute h-[16.001px] left-[16.63px] top-[31.95px] w-[30.704px]" data-name="Text">
      <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[15px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Inbox</p>
    </div>
  );
}

function Icon33() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[87.5%_42.78%_8.33%_42.78%]" data-name="Vector">
        <div className="absolute inset-[-100.03%_-28.87%_-100.01%_-28.87%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.54968 2.49791">
            <path d={svgPaths.p3b761900} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_12.5%_29.17%_12.5%]" data-name="Vector">
        <div className="absolute inset-[-6.67%_-5.56%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.652 14.1544">
            <path d={svgPaths.p2cc7fd00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 size-[19.983px] top-0" data-name="Container">
      <Icon33 />
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute bg-[#fb2c36] content-stretch flex items-center justify-center left-[3.98px] rounded-[38694900px] size-[19.983px] top-[-3.98px]" data-name="Text">
      <p className="css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] not-italic relative shrink-0 text-[12px] text-center text-white">4</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="absolute left-[22px] size-[19.983px] top-[7.98px]" data-name="Container">
      <Container59 />
      <Text18 />
    </div>
  );
}

function Button15() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[63.984px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text17 />
        <Container60 />
      </div>
    </div>
  );
}

function Icon34() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[62.5%_20.83%_12.5%_20.83%]" data-name="Vector">
        <div className="absolute inset-[-16.67%_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3218 6.66091">
            <path d={svgPaths.p3e1d9680} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[12.5%_33.33%_54.17%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32614 8.32614">
            <path d={svgPaths.p336d6c00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 size-[19.983px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Icon34 />
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-[44.831px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute css-ew64yg font-['Arial:Regular',sans-serif] leading-[16px] left-[22px] not-italic text-[#6a7282] text-[12px] text-center top-[-2.15px] translate-x-[-50%]">Account</p>
      </div>
    </div>
  );
}

function Button16() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-[68.795px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-center justify-center relative size-full">
        <Container61 />
        <Text19 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="h-[55.93px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2.721px] py-0 relative size-full">
          <Button12 />
          <Button13 />
          <Button14 />
          <Button15 />
          <Button16 />
        </div>
      </div>
    </div>
  );
}

function BottomNav() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[57.083px] items-start left-0 pb-0 pt-[1.153px] px-0 top-[900.07px] w-[375.942px]" data-name="BottomNav">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t-[1.153px] inset-0 pointer-events-none" />
      <Container62 />
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  return (
    <div className="bg-[#e8e8e6] relative size-full" data-name="Mobile Customer App Prototype">
      <CustomerHomeScreen14 />
      <BottomNav />
    </div>
  );
}