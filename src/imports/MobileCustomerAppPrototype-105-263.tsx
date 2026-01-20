import svgPaths from "./svg-zrhe84rui5";
import React, { useState } from 'react';
import { Phone, ChevronRight, X, ArrowLeft, AlertCircle } from 'lucide-react';

// Mock overdue installments data
const overdueInstallments = [
  {
    id: '1',
    name: 'Payment 5 (Down Payment)',
    dueDate: '15 Jan 2025',
    amount: 850000000,
    status: 'Overdue',
    paidAmount: 0,
    outstandingAmount: 850000000,
    daysPastDue: 15,
  },
  {
    id: '2',
    name: 'Payment 6 (Construction Progress)',
    dueDate: '28 Dec 2024',
    amount: 425000000,
    status: 'Overdue',
    paidAmount: 0,
    outstandingAmount: 425000000,
    daysPastDue: 33,
  },
];

function Heading1() {
  return (
    <div className="h-[32.001px] relative shrink-0 w-full" data-name="Heading 2">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[32px] left-0 not-italic text-[#101828] text-[24px] top-[-2px] w-[182px] whitespace-pre-wrap">Unit TMR-12-08</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-0 not-italic text-[#4a5565] text-[16px] top-[-1.85px] whitespace-pre">The Metropole Residences</p>
    </div>
  );
}

function Container() {
  return (
    <div className="h-[59.984px] relative shrink-0 w-[186.151px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[3.982px] items-start relative size-full">
        <Heading1 />
        <Paragraph />
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#fef3c6] h-[27.965px] relative rounded-[38694900px] shrink-0 w-[66.435px]" data-name="Badge">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[12px] py-[4px] relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#bb4d00] text-[14px] whitespace-pre">Paying</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex h-[59.984px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container />
      <Badge />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px] whitespace-pre">Total Value</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px] whitespace-pre">8.500.000.000 ₫</p>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[3.982px] h-[67.949px] items-start left-0 pb-0 pt-[11.982px] px-[11.982px] rounded-[10px] top-0 w-[182.511px]" data-name="Container">
      <Paragraph1 />
      <Paragraph2 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[16.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[16px] left-0 not-italic text-[#6a7282] text-[12px] top-[-2.15px] whitespace-pre">Payment Progress</p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#00a63e] text-[16px] top-[-1.85px] w-[33px] whitespace-pre-wrap">65%</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex flex-col gap-[3.982px] h-[67.949px] items-start left-[198.49px] pb-0 pt-[11.982px] px-[11.982px] rounded-[10px] top-0 w-[182.529px]" data-name="Container">
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[67.949px] relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container3 />
    </div>
  );
}

// Overdue Warning Alert
function OverdueAlert() {
  return (
    <div className="bg-[#fef2f2] border border-[#fecaca] rounded-[14px] p-4" data-name="OverdueAlert">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#dc2626] flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#991b1b] mb-1">
            Overdue Payment
          </p>
          <p className="font-['Arial:Regular',sans-serif] text-[12px] text-[#7f1d1d] leading-[18px]">
            You have 2 overdue installments totaling 1.275.000.000 ₫. Please contact accounting for payment arrangement.
          </p>
        </div>
      </div>
    </div>
  );
}

// Call Accounting Button
function CallAccountingButton() {
  const phoneNumber = '1900888999';
  
  return (
    <a 
      href={`tel:${phoneNumber}`}
      className="bg-[#90533a] h-[56px] rounded-[14px] shadow-[0px_4px_12px_rgba(144,83,58,0.25)] flex items-center justify-center gap-2 hover:bg-[#7d4733] transition-colors w-full"
      data-name="CallAccountingButton"
    >
      <Phone className="w-5 h-5 text-white" />
      <p className="font-['Arial:Bold',sans-serif] text-[16px] text-white">
        Call Accounting: {phoneNumber}
      </p>
    </a>
  );
}

function Container5({ onInstallmentClick }: { onInstallmentClick: (id: string) => void }) {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[15.983px] h-auto items-start left-0 pb-[23.983px] pt-[23.983px] px-[23.983px] top-[61.07px] w-[428.989px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Container1 />
      <Container4 />
      <OverdueAlert />
      <CallAccountingButton />
    </div>
  );
}

function Button() {
  return (
    <div className="flex-[1_0_0] h-[45.119px] min-h-px min-w-px relative" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#2d3648] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[71.79px] not-italic text-[#2d3648] text-[14px] text-center top-[9.98px] translate-x-[-50%] whitespace-pre">Contract</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="flex-[1_0_0] h-[45.119px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[72.33px] not-italic text-[#6a7282] text-[14px] text-center top-[10.56px] translate-x-[-50%] whitespace-pre">Payments</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="flex-[1_0_0] h-[45.119px] min-h-px min-w-px relative" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-[72.45px] not-italic text-[#6a7282] text-[14px] text-center top-[10.56px] translate-x-[-50%] whitespace-pre">Statements</p>
      </div>
    </div>
  );
}

function Tabs() {
  return (
    <div className="absolute content-stretch flex h-[46.272px] items-start left-0 pb-[1.153px] pt-0 px-0 top-[400px] w-[428.989px]" data-name="Tabs">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Button />
      <Button1 />
      <Button3 />
    </div>
  );
}

// Overdue Installments Section
function OverdueInstallmentRow({ installment, onClick }: { installment: typeof overdueInstallments[0]; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full p-4 bg-white border border-[#fecaca] rounded-[12px] hover:bg-[#fef2f2] transition-colors mb-3"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex-1 text-left">
          <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#101828] mb-1">
            {installment.name}
          </p>
          <p className="font-['Arial:Regular',sans-serif] text-[12px] text-[#6a7282]">
            Due: {installment.dueDate}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="bg-[#fee2e2] px-2.5 py-1 rounded-full">
            <p className="font-['Arial:Bold',sans-serif] text-[11px] text-[#dc2626]">
              OVERDUE
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#9ca3af]" />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <p className="font-['Arial:Regular',sans-serif] text-[12px] text-[#6a7282]">
          {installment.daysPastDue} days past due
        </p>
        <p className="font-['Arial:Bold',sans-serif] text-[16px] text-[#dc2626]">
          {installment.amount.toLocaleString('vi-VN')} ₫
        </p>
      </div>
    </button>
  );
}

function OverdueInstallmentsSection({ onInstallmentClick }: { onInstallmentClick: (id: string) => void }) {
  return (
    <div className="bg-white rounded-[14px] p-5 shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)]" data-name="OverdueInstallments">
      <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-4">
        Overdue Installments
      </h3>
      {overdueInstallments.map((installment) => (
        <OverdueInstallmentRow
          key={installment.id}
          installment={installment}
          onClick={() => onInstallmentClick(installment.id)}
        />
      ))}
    </div>
  );
}

function ApartmentDetailScreen() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="ApartmentDetailScreen">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px] whitespace-pre">Contract Details</p>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[78.075px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">SPA Number</p>
      </div>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[111.68px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">SPA-2024-001234</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text />
        <Text1 />
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[56.2px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">SPA Date</p>
      </div>
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[77.931px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">15 Mar 2024</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex h-[37.119px] items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Text2 />
      <Text3 />
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[120.005px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Expected Handover</p>
      </div>
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[78.399px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">30 Dec 2025</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text4 />
        <Text5 />
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[59.66px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Built Area</p>
      </div>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[48.362px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[49px] whitespace-pre-wrap">95.5 m²</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text6 />
        <Text7 />
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[73.805px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Usable Area</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[48.326px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[49px] whitespace-pre-wrap">88.2 m²</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text8 />
        <Text9 />
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[92.508px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Handover Area</p>
      </div>
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[48.362px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Arial:Regular',sans-serif] leading-[20px] left-0 not-italic text-[#101828] text-[14px] top-[-2px] w-[49px] whitespace-pre-wrap">95.5 m²</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[35.965px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex items-start justify-between pb-0 pt-[7.982px] px-0 relative size-full">
        <Text10 />
        <Text11 />
      </div>
    </div>
  );
}

function ApartmentDetailScreen1() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[281.47px] items-start relative shrink-0 w-full" data-name="ApartmentDetailScreen">
      <Container6 />
      <Container7 />
      <Container8 />
      <Container9 />
      <Container10 />
      <Container11 />
    </div>
  );
}

function Card() {
  return (
    <div className="bg-white h-[355.725px] relative rounded-[14px] shrink-0 w-full" data-name="Card2">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[15.983px] items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <ApartmentDetailScreen />
        <ApartmentDetailScreen1 />
      </div>
    </div>
  );
}

function ApartmentDetailScreen2() {
  return (
    <div className="h-[24.001px] relative shrink-0 w-full" data-name="ApartmentDetailScreen">
      <p className="absolute font-['Arial:Bold',sans-serif] leading-[24px] left-0 not-italic text-[#101828] text-[16px] top-[-1.85px] whitespace-pre">Financial Details</p>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[101.193px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Net Selling Price</p>
      </div>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[100.058px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">7.800.000.000 ₫</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex h-[37.119px] items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Text12 />
      <Text13 />
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[135.014px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Land Value Deduction</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[89.463px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">450.000.000 ₫</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text14 />
        <Text15 />
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[56.507px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Total VAT</p>
      </div>
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[88.904px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">780.000.000 ₫</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[37.119px] items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Text16 />
      <Text17 />
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[105.157px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#4a5565] text-[14px] whitespace-pre">Maintenance Fee</p>
      </div>
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[89.211px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Regular',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">470.000.000 ₫</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-[1.153px] pt-[7.982px] px-0 relative size-full">
        <Text18 />
        <Text19 />
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[127.392px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">Total Contract Value</p>
      </div>
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[20.001px] relative shrink-0 w-[104.851px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <p className="font-['Arial:Bold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] whitespace-pre">8.500.000.000 ₫</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="h-[37.119px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-solid border-t-[1.153px] inset-0 pointer-events-none" />
      <div className="content-stretch flex items-start justify-between pb-0 pt-[9.135px] px-0 relative size-full">
        <Text20 />
        <Text21 />
      </div>
    </div>
  );
}

function ApartmentDetailScreen3() {
  return (
    <div className="content-stretch flex flex-col gap-[11.982px] h-[233.522px] items-start relative shrink-0 w-full" data-name="ApartmentDetailScreen">
      <Container12 />
      <Container13 />
      <Container14 />
      <Container15 />
      <Container16 />
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white h-[307.777px] relative rounded-[14px] shrink-0 w-full" data-name="Card2">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="content-stretch flex flex-col gap-[15.983px] items-start pb-[1.153px] pt-[17.136px] px-[17.136px] relative size-full">
        <ApartmentDetailScreen2 />
        <ApartmentDetailScreen3 />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute inset-[8.33%_16.67%]" data-name="Vector">
        <div className="absolute inset-[-5%_-6.25%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9871 18.3175">
            <path d={svgPaths.p173fd000} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[8.33%_16.67%_66.67%_58.33%]" data-name="Vector">
        <div className="absolute inset-[-16.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66091 6.66091">
            <path d={svgPaths.p3c3c4f80} id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[37.5%_58.33%_62.5%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-50%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33046 1.66523">
            <path d="M2.49784 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[54.17%_33.33%_45.83%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32614 1.66523">
            <path d="M7.49353 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[70.83%_33.33%_29.17%_33.33%]" data-name="Vector">
        <div className="absolute inset-[-0.83px_-12.5%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.32614 1.66523">
            <path d="M7.49353 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #90533A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[87.46px] size-[19.983px] top-[15.14px]" data-name="Text">
      <Icon />
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white h-[50.272px] relative rounded-[14px] shrink-0 w-full" data-name="Button2">
      <div aria-hidden="true" className="absolute border-[#90533a] border-[1.153px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Text22 />
      <p className="absolute font-['Arial:Regular',sans-serif] leading-[24px] left-[204.93px] not-italic text-[#90533a] text-[16px] text-center top-[11.29px] translate-x-[-50%] whitespace-pre">View Full Contract (Kyta)</p>
    </div>
  );
}

function Container17({ onInstallmentClick }: { onInstallmentClick: (id: string) => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15.983px] items-start left-[23.98px] top-[470px] w-[381.023px] pb-20" data-name="Container">
      <OverdueInstallmentsSection onInstallmentClick={onInstallmentClick} />
      <Card />
      <Card1 />
      <Button2 />
    </div>
  );
}

function ApartmentDetailScreen4({ onInstallmentClick }: { onInstallmentClick: (id: string) => void }) {
  return (
    <div className="bg-[#f9fafb] min-h-screen relative shrink-0 w-full pb-20" data-name="ApartmentDetailScreen">
      <Container5 onInstallmentClick={onInstallmentClick} />
      <Tabs />
      <Container17 onInstallmentClick={onInstallmentClick} />
    </div>
  );
}

function App({ onInstallmentClick }: { onInstallmentClick: (id: string) => void }) {
  return (
    <div className="absolute bg-white content-stretch flex flex-col min-h-screen items-start left-0 top-0 w-[428.989px]" data-name="App">
      <ApartmentDetailScreen4 onInstallmentClick={onInstallmentClick} />
    </div>
  );
}

function Icon1() {
  return (
    <div className="h-[19.983px] overflow-clip relative shrink-0 w-full" data-name="Icon">
      <div className="absolute bottom-[20.83%] left-[20.83%] right-1/2 top-[20.83%]" data-name="Vector">
        <div className="absolute inset-[-7.14%_-14.29%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.49353 13.3218">
            <path d={svgPaths.pd1d1c00} id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
      <div className="absolute bottom-1/2 left-[20.83%] right-[20.83%] top-1/2" data-name="Vector">
        <div className="absolute inset-[-0.83px_-7.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3218 1.66523">
            <path d="M12.4892 0.832614H0.832614" id="Vector" stroke="var(--stroke-0, #364153)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66523" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="relative rounded-[10px] shrink-0 size-[35.947px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-0 pt-[7.982px] px-[7.982px] relative size-full">
        <Icon1 />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[28.001px] relative shrink-0 w-[215.035px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <p className="absolute font-['Arial:Bold',sans-serif] leading-[28px] left-0 not-italic text-[#101828] text-[18px] top-[-1.85px] whitespace-pre">The Metropole Residences</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex gap-[11.982px] h-[35.947px] items-center pl-[-7.982px] pr-0 py-0 relative shrink-0 w-full" data-name="Container">
      <Button4 />
      <Heading />
    </div>
  );
}

function TopBar() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col h-[61.065px] items-start left-0 pb-[1.153px] pt-[11.982px] px-[15.983px] top-0 w-[428.989px]" data-name="TopBar">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b-[1.153px] border-solid inset-0 pointer-events-none" />
      <Container18 />
    </div>
  );
}

// Payment Installment Detail Screen
function PaymentInstallmentDetail({ installmentId, onClose }: { installmentId: string; onClose: () => void }) {
  const installment = overdueInstallments.find(i => i.id === installmentId);
  
  if (!installment) return null;

  return (
    <div className="fixed inset-0 bg-[#f9fafb] z-50 overflow-auto">
      {/* Top Bar */}
      <div className="bg-white sticky top-0 z-10 border-b border-[#e5e7eb]">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#364153]" />
          </button>
          <h1 className="font-['Arial:Bold',sans-serif] text-[18px] text-[#101828]">
            Payment Details
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6 pb-24">
        {/* Status Alert */}
        <div className="bg-[#fef2f2] border-2 border-[#fca5a5] rounded-[16px] p-5">
          <div className="flex items-start gap-3 mb-3">
            <AlertCircle className="w-6 h-6 text-[#dc2626] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-['Arial:Bold',sans-serif] text-[16px] text-[#991b1b] mb-1">
                Payment Overdue
              </p>
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#7f1d1d]">
                This payment is {installment.daysPastDue} days past the due date
              </p>
            </div>
          </div>
        </div>

        {/* Installment Details Card */}
        <div className="bg-white rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] p-5">
          <h2 className="font-['Arial:Bold',sans-serif] text-[18px] text-[#101828] mb-4">
            Installment Information
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Installment ID
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#101828]">
                INV-2025-{installment.id.padStart(4, '0')}
              </p>
            </div>

            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Description
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#101828] text-right max-w-[200px]">
                {installment.name}
              </p>
            </div>

            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Due Date
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#dc2626]">
                {installment.dueDate}
              </p>
            </div>

            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Status
              </p>
              <div className="bg-[#fee2e2] px-3 py-1 rounded-full">
                <p className="font-['Arial:Bold',sans-serif] text-[12px] text-[#dc2626]">
                  {installment.status.toUpperCase()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Breakdown Card */}
        <div className="bg-white rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1)] p-5">
          <h2 className="font-['Arial:Bold',sans-serif] text-[18px] text-[#101828] mb-4">
            Payment Breakdown
          </h2>

          <div className="space-y-4">
            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Total Amount
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828]">
                {installment.amount.toLocaleString('vi-VN')} ₫
              </p>
            </div>

            <div className="flex justify-between items-start pb-3 border-b border-[#f3f4f6]">
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#6a7282]">
                Paid Amount
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[14px] text-[#00a63e]">
                {installment.paidAmount.toLocaleString('vi-VN')} ₫
              </p>
            </div>

            <div className="flex justify-between items-start pt-2 border-t-2 border-[#d1d5dc]">
              <p className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828]">
                Outstanding Amount
              </p>
              <p className="font-['Arial:Bold',sans-serif] text-[18px] text-[#dc2626]">
                {installment.outstandingAmount.toLocaleString('vi-VN')} ₫
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-[#eff6ff] border border-[#bedbff] rounded-[16px] p-5">
          <h3 className="font-['Arial:Bold',sans-serif] text-[16px] text-[#101828] mb-3">
            Need Assistance?
          </h3>
          <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#4a5565] mb-4 leading-[22px]">
            Please contact our Accounting Department to arrange payment or discuss your payment schedule.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#00289B]" />
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#101828]">
                Hotline: <span className="font-['Arial:Bold',sans-serif]">1900 888 999</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#00289B]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <p className="font-['Arial:Regular',sans-serif] text-[14px] text-[#101828]">
                Email: <span className="font-['Arial:Bold',sans-serif]">accounting@capitaland.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <a
          href="tel:1900888999"
          className="bg-[#90533a] h-[56px] rounded-[16px] shadow-[0px_4px_12px_rgba(144,83,58,0.25)] flex items-center justify-center gap-2 hover:bg-[#7d4733] transition-colors w-full"
        >
          <Phone className="w-5 h-5 text-white" />
          <p className="font-['Arial:Bold',sans-serif] text-[16px] text-white">
            Call Accounting Now
          </p>
        </a>
      </div>
    </div>
  );
}

export default function MobileCustomerAppPrototype() {
  const [selectedInstallmentId, setSelectedInstallmentId] = useState<string | null>(null);

  return (
    <div className="bg-[#e8e8e6] relative size-full" data-name="Mobile Customer App Prototype">
      <App onInstallmentClick={setSelectedInstallmentId} />
      <TopBar />
      
      {selectedInstallmentId && (
        <PaymentInstallmentDetail
          installmentId={selectedInstallmentId}
          onClose={() => setSelectedInstallmentId(null)}
        />
      )}
    </div>
  );
}
