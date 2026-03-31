import svgPaths from "./svg-9ddhqzits7";
import imgContent from "figma:asset/75bbf14372bf1565a71e264b3a52b13b2af7fe79.png";
import imgAvatar from "figma:asset/6424b0d14893954b1bbf127484daab7d652e2e3f.png";
import { imgGroup } from "./svg-g9alg";

function TextPadding() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#014bbc] text-[12px] whitespace-nowrap">Add Funds</p>
    </div>
  );
}

function TextPadding1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#014bbc] text-[12px] whitespace-nowrap">Create Transfer</p>
    </div>
  );
}

function Actions() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="Actions">
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="download-01">
          <div className="absolute inset-[12.5%]" data-name="Icon">
            <div className="absolute inset-[-5.54%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.33 13.33">
                <path d={svgPaths.p38854980} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
              </svg>
            </div>
          </div>
        </div>
        <TextPadding />
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="switch-horizontal-02">
          <div className="absolute inset-[12.5%_16.67%]" data-name="Icon">
            <div className="absolute inset-[-5.54%_-6.23%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9967 13.33">
                <path d={svgPaths.p3a0c4000} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
              </svg>
            </div>
          </div>
        </div>
        <TextPadding1 />
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5555px]" data-name="Content">
      <div aria-hidden="true" className="absolute inset-0 rounded-[5555px]">
        <div className="absolute bg-[#e0e0e0] inset-0 rounded-[5555px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[5555px] size-full" src={imgContent} />
      </div>
      <div aria-hidden="true" className="absolute border-[0.556px] border-[rgba(0,0,0,0.08)] border-solid inset-0 rounded-[5555px]" />
    </div>
  );
}

function Wrapper() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-center left-0 p-[1.667px] pointer-events-none rounded-[5555px] size-[40px] top-0" data-name="Wrapper">
      <div aria-hidden="true" className="absolute border-[0.556px] border-[rgba(0,0,0,0.08)] border-solid inset-[-0.556px] rounded-[5555.556px]" />
      <Content />
    </div>
  );
}

function User() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-name="User">
      <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip p-[8px] relative rounded-[12px] shrink-0" data-name="Buttons/Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="settings-01">
          <div className="absolute inset-[8.33%]" data-name="Icon">
            <div className="absolute inset-[-5%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                <g id="Icon">
                  <path d={svgPaths.p32a34900} stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  <path d={svgPaths.p1d320d00} stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[12px] shrink-0" data-name="Buttons/Button">
        <div className="overflow-clip relative shrink-0 size-[20px]" data-name="bell-01">
          <div className="absolute inset-[8.33%_13.58%_8.33%_13.59%]" data-name="Icon">
            <div className="absolute inset-[-5%_-5.72%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.2317 18.3333">
                <path d={svgPaths.p232d0100} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="relative rounded-[5555px] shrink-0 size-[40px]" data-name="Avatar profile photo">
        <Wrapper />
        <div className="absolute bottom-[1.11px] overflow-clip right-[1.11px] size-[11.111px]" data-name="Verified tick">
          <div className="absolute flex inset-[-14.21%_-14.22%_-14.22%_-14.22%] items-center justify-center">
            <div className="flex-none h-[10.921px] rotate-[22.5deg] w-[10.922px]">
              <div className="relative size-full" data-name="Vector">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9225 10.9214">
                  <path d={svgPaths.p19c68900} fill="var(--fill-0, #2E90FA)" id="Vector" />
                </svg>
              </div>
            </div>
          </div>
          <div className="absolute inset-[29.68%_29.68%_26.56%_26.56%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.86157 4.86197">
              <path clipRule="evenodd" d={svgPaths.pc383500} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Header">
      <Actions />
      <User />
    </div>
  );
}

function TabButtonBase() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center overflow-clip p-[6px] relative rounded-[8px] shrink-0" data-name="_Tab button base">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="dots-vertical">
        <div className="absolute inset-[16.67%_45.83%]" data-name="Icon">
          <div className="absolute inset-[-9.37%_-75%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3.33333 12.6667">
              <g id="Icon">
                <path d={svgPaths.p246cec00} stroke="var(--stroke-0, #181D27)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p37afd600} stroke="var(--stroke-0, #181D27)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                <path d={svgPaths.p18ab1180} stroke="var(--stroke-0, #181D27)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function HorizontalTabs() {
  return (
    <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center justify-center p-[4px] relative rounded-[12px] shrink-0 size-[38px]" data-name="Horizontal tabs">
      <TabButtonBase />
    </div>
  );
}

function Filters() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Filters">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center p-[4px] relative rounded-[12px] shrink-0 w-[314px]" data-name="Horizontal tabs">
        <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="_Tab button base">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[6px] relative w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">1 week</p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="_Tab button base">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[6px] relative w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">1 month</p>
            </div>
          </div>
        </div>
        <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] shadow-[0px_1px_3px_0px_rgba(10,13,18,0.1),0px_1px_2px_-1px_rgba(10,13,18,0.1)]" data-name="_Tab button base">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[6px] relative w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] whitespace-nowrap">6 months</p>
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px]" data-name="_Tab button base">
          <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="content-stretch flex gap-[8px] items-center justify-center px-[12px] py-[6px] relative w-full">
              <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">1 year</p>
            </div>
          </div>
        </div>
      </div>
      <HorizontalTabs />
    </div>
  );
}

function Title() {
  return (
    <div className="relative shrink-0 w-full" data-name="Title">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[4px] relative w-full">
          <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
            <p className="leading-[20px]">Total Cash Balance</p>
          </div>
          <Filters />
        </div>
      </div>
    </div>
  );
}

function Amount() {
  return (
    <div className="relative shrink-0 w-full" data-name="Amount">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[2px] items-center px-[6px] relative w-full">
          <p className="font-['Inter:Semibold',sans-serif] leading-[0] not-italic relative shrink-0 text-[#181d27] text-[24px] whitespace-nowrap">
            <span className="leading-[32px]">$23,321,657</span>
            <span className="leading-[32px] text-[#717680]">.33</span>
          </p>
          <div className="content-stretch flex items-center justify-center overflow-clip p-[8px] relative rounded-[12px] shrink-0" data-name="Buttons/Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-down">
              <div className="absolute bottom-[37.5%] left-1/4 right-1/4 top-[37.5%]" data-name="Icon">
                <div className="absolute inset-[-16.67%_-8.33%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.6667 6.66667">
                    <path d={svgPaths.p1b1fa300} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrendChange() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="Trend Change">
      <div className="overflow-clip relative shrink-0 size-[12px]" data-name="trend-up-01">
        <div className="absolute inset-[29.17%_8.33%]" data-name="Icon">
          <div className="absolute inset-[-15%_-7.5%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 6.5">
              <path d={svgPaths.p1ae31d80} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] not-italic relative shrink-0 text-[#079455] text-[10px] text-center whitespace-nowrap">1.56%</p>
    </div>
  );
}

function ChangeAndText() {
  return (
    <div className="relative shrink-0 w-full" data-name="Change and text">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[6px] relative w-full">
          <TrendChange />
          <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[18px] min-h-px min-w-px not-italic overflow-hidden relative text-[#535862] text-[12px] text-ellipsis whitespace-nowrap">past 6 months</p>
        </div>
      </div>
    </div>
  );
}

function NumberAndBadge() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <Title />
      <Amount />
      <ChangeAndText />
    </div>
  );
}

function Amount1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$24M</p>
    </div>
  );
}

function Divider() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$6.0M</p>
    </div>
  );
}

function Divider1() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount3() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$4.5M</p>
    </div>
  );
}

function Divider2() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount4() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$3.0M</p>
    </div>
  );
}

function Divider3() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount5() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$1.5M</p>
    </div>
  );
}

function Divider4() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount6() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$100K</p>
    </div>
  );
}

function Divider5() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 685 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="684.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Series() {
  return (
    <div className="absolute h-[178px] left-0 right-0 top-[14px]" data-name="Series 1">
      <div className="absolute inset-[-0.57%_0_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 687 175.292">
          <g id="Series 1">
            <g id="Background">
              <mask height="175" id="mask0_1_21579" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="686" x="1" y="1">
                <g id="Mask">
                  <rect fill="url(#paint0_linear_1_21579)" height="174" transform="translate(1.00012 1.29192)" width="685" />
                </g>
              </mask>
              <g mask="url(#mask0_1_21579)">
                <path d={svgPaths.p13f1200} fill="var(--fill-0, #7F56D9)" id="Color" opacity="0.05" />
              </g>
            </g>
            <path d={svgPaths.p1053b980} id="Line" stroke="var(--stroke-0, #0060F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_1_21579" x1="342.5" x2="342.5" y1="0" y2="174">
              <stop />
              <stop offset="1" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-h-px min-w-px relative" data-name="Content">
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px min-w-px relative w-full" data-name="_Y-axis">
        <div className="content-stretch flex gap-[24px] h-[22px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount1 />
          <Divider />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount2 />
          <Divider1 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount3 />
          <Divider2 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount4 />
          <Divider3 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount5 />
          <Divider4 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount6 />
          <Divider5 />
        </div>
      </div>
      <div className="relative shrink-0 w-full" data-name="_X-axis">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal items-center justify-between leading-[18px] not-italic pl-[64px] pr-[24px] relative text-[#535862] text-[12px] text-center w-full whitespace-nowrap">
            <p className="relative shrink-0">Jan</p>
            <p className="relative shrink-0">Feb</p>
            <p className="relative shrink-0">Mar</p>
            <p className="relative shrink-0">Apr</p>
            <p className="relative shrink-0">May</p>
            <p className="relative shrink-0">Jun</p>
          </div>
        </div>
      </div>
      <div className="absolute inset-[0_0_52px_40px] overflow-clip" data-name="_Chart data">
        <Series />
      </div>
    </div>
  );
}

function Axis() {
  return (
    <div className="absolute content-stretch flex gap-[4px] inset-0 items-start" data-name="Axis">
      <Content1 />
    </div>
  );
}

function Chart() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[20px] self-stretch" data-name="Chart">
      <div className="content-stretch flex flex-col gap-[8px] items-start pb-[8px] pt-[20px] px-[8px] relative size-full">
        <NumberAndBadge />
        <div className="h-[240px] relative shrink-0 w-full" data-name="Line and bar chart">
          <Axis />
        </div>
      </div>
    </div>
  );
}

function TextPadding2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] not-italic relative shrink-0 text-[#014bbc] text-[10px] whitespace-nowrap">View all</p>
    </div>
  );
}

function HorizontalContainer() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Horizontal container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function HeadingAndIcon() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <HorizontalContainer />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">{`USD `}</p>
      </div>
    </div>
  );
}

function Amount7() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">$5,985,635.63</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$5,985,635.63</p>
    </div>
  );
}

function Content2() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon />
          <Amount7 />
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[1.72%_1.72%_1.73%_1.72%]" data-name="Horizontal container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4489 15.4483">
        <g id="Group">
          <path d={svgPaths.p1980e400} fill="var(--fill-0, #0052B4)" id="Vector" />
          <path d={svgPaths.p17a1eb71} fill="var(--fill-0, #0052B4)" id="Vector_2" />
          <path d={svgPaths.p2196b680} fill="var(--fill-0, #0052B4)" id="Vector_3" />
          <path d={svgPaths.pd626600} fill="var(--fill-0, #0052B4)" id="Vector_4" />
          <path d={svgPaths.p8861280} fill="var(--fill-0, #0052B4)" id="Vector_5" />
          <path d={svgPaths.p13c2ee80} fill="var(--fill-0, #0052B4)" id="Vector_6" />
          <path d={svgPaths.p11957d00} fill="var(--fill-0, #0052B4)" id="Vector_7" />
          <path d={svgPaths.pd61cd00} fill="var(--fill-0, #0052B4)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function HeadingAndIcon1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="GB">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group />
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <g id="Group">
              <path d={svgPaths.p1e3c4080} fill="var(--fill-0, #D80027)" id="Vector" />
              <path d={svgPaths.p10d8d400} fill="var(--fill-0, #D80027)" id="Vector_2" />
              <path d={svgPaths.p3d1e6880} fill="var(--fill-0, #D80027)" id="Vector_3" />
              <path d={svgPaths.p14fdcd00} fill="var(--fill-0, #D80027)" id="Vector_4" />
              <path d={svgPaths.p371b00} fill="var(--fill-0, #D80027)" id="Vector_5" />
            </g>
          </svg>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">GBP</p>
      </div>
    </div>
  );
}

function Amount8() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">£200,751.57</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$153,053.48</p>
    </div>
  );
}

function Content3() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon1 />
          <Amount8 />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-0 mask-intersect mask-luminance mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[24px_24px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Group">
          <path d="M0 0H16V16H0V0Z" fill="var(--fill-0, #0052B4)" id="Vector" />
          <path d={svgPaths.p38f5b2f2} fill="var(--fill-0, #FFDA44)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group1 />
    </div>
  );
}

function HeadingAndIcon2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="EU">
          <MaskGroup />
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">EUR</p>
      </div>
    </div>
  );
}

function Amount9() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">€120,596.41</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$139,044.04</p>
    </div>
  );
}

function Content4() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon2 />
          <Amount9 />
        </div>
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[24.33%_23.99%_25.9%_26.16%]" data-name="Horizontal container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.97631 7.96361">
        <g id="Group">
          <path d={svgPaths.p20e07200} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          <path d={svgPaths.p2ab27080} fill="var(--fill-0, #F0F0F0)" id="Vector_2" />
          <path d={svgPaths.p64a5f20} fill="var(--fill-0, #F0F0F0)" id="Vector_3" />
          <path d={svgPaths.p12f68280} fill="var(--fill-0, #F0F0F0)" id="Vector_4" />
          <path d={svgPaths.p196b2100} fill="var(--fill-0, #F0F0F0)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function HeadingAndIcon3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="HK">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #D80027)" id="Vector" />
          </svg>
          <Group2 />
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">HKD</p>
      </div>
    </div>
  );
}

function Amount10() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">HKD 393,093.95</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$50,520.63</p>
    </div>
  );
}

function Content5() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon3 />
          <Amount10 />
        </div>
      </div>
    </div>
  );
}

function HeadingAndIcon4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="AE">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <div className="absolute inset-[67.39%_3.11%_0_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p358a5780} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[0_3.11%_67.39%_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p27085c20} fill="var(--fill-0, #6DA544)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.21741 15.0048">
              <path d={svgPaths.p3f94cf00} fill="var(--fill-0, #A2001D)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">AED</p>
      </div>
    </div>
  );
}

function Amount11() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">AED 183,083.78</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">{`$49,852.63 `}</p>
    </div>
  );
}

function Content6() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon4 />
          <Amount11 />
        </div>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative w-full" data-name="List">
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Account 2">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content2 />
          </div>
        </div>
      </div>
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Account 6">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content3 />
          </div>
        </div>
      </div>
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Account 3">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content4 />
          </div>
        </div>
      </div>
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Account 4">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content5 />
          </div>
        </div>
      </div>
      <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[16px] w-full" data-name="Account 5">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content6 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Column() {
  return (
    <div className="bg-white relative rounded-[20px] self-stretch shrink-0 w-[396px]" data-name="Column">
      <div className="content-stretch flex flex-col gap-[8px] items-start pb-[12px] pt-[20px] px-[12px] relative size-full">
        <div className="relative shrink-0 w-full" data-name="Title">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center justify-between px-[6px] relative w-full">
              <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
                <p className="leading-[20px]">Top currency balances</p>
              </div>
              <div className="content-stretch flex items-center justify-center opacity-0 overflow-clip relative shrink-0" data-name="Buttons/Button">
                <TextPadding2 />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="chevron-right">
                  <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-11.11%_-22.22%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.33333 7.33333">
                        <path d={svgPaths.p1db3a00} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <List />
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex gap-[8px] h-[368px] items-start relative shrink-0 w-full" data-name="Section">
      <Chart />
      <Column />
    </div>
  );
}

function TextPadding3() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] not-italic relative shrink-0 text-[#014bbc] text-[10px] whitespace-nowrap">View all</p>
    </div>
  );
}

function OutlineInner() {
  return <div className="absolute border-2 border-[#0060f0] border-solid inset-[-20%] opacity-30 rounded-[24px]" data-name="Outline inner" />;
}

function OutlineOuter() {
  return <div className="absolute border-2 border-[#0060f0] border-solid inset-[-45%] opacity-10 rounded-[24px]" data-name="Outline outer" />;
}

function TextWrap() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text wrap">
      <div className="content-stretch flex items-start pr-[32px] relative w-full">
        <p className="flex-[1_0_0] font-['Inter:Semibold',sans-serif] leading-[18px] min-h-px min-w-px not-italic relative text-[#414651] text-[12px]">Please enable the CNY Local transfer method</p>
      </div>
    </div>
  );
}

function TextAndSupportingText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-full items-start min-h-px min-w-px relative" data-name="Text and supporting text">
      <TextWrap />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] w-full">To send CNY via the Local transfer method, please provide additional materials.</p>
    </div>
  );
}

function TextPadding4() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#014bbc] text-[14px] whitespace-nowrap">Process</p>
    </div>
  );
}

function Alert() {
  return (
    <div className="bg-[#fafafa] relative rounded-[12px] shrink-0 w-full" data-name="Alert">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <div className="relative rounded-[9999px] shrink-0 size-[20px]" data-name="Featured icon outline">
            <OutlineInner />
            <OutlineOuter />
            <div className="absolute inset-0 overflow-clip" data-name="info-circle">
              <div className="absolute inset-[8.33%]" data-name="Icon">
                <div className="absolute inset-[-5%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                    <path d={svgPaths.p1f3a5600} id="Icon" stroke="var(--stroke-0, #0060F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <TextAndSupportingText />
          </div>
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
            <TextPadding4 />
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                <div className="absolute inset-[-8.33%_-16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 11.6667">
                    <path d={svgPaths.p324d0480} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function OutlineInner1() {
  return <div className="absolute border-2 border-[#0060f0] border-solid inset-[-20%] opacity-30 rounded-[24px]" data-name="Outline inner" />;
}

function OutlineOuter1() {
  return <div className="absolute border-2 border-[#0060f0] border-solid inset-[-45%] opacity-10 rounded-[24px]" data-name="Outline outer" />;
}

function TextWrap1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Text wrap">
      <div className="content-stretch flex items-start pr-[32px] relative w-full">
        <p className="flex-[1_0_0] font-['Inter:Semibold',sans-serif] leading-[18px] min-h-px min-w-px not-italic relative text-[#414651] text-[12px]">Verify your email</p>
      </div>
    </div>
  );
}

function TextAndSupportingText1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] h-full items-start min-h-px min-w-px relative" data-name="Text and supporting text">
      <TextWrap1 />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] w-full">Check your inbox to verify your email address.</p>
    </div>
  );
}

function TextPadding5() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic relative shrink-0 text-[#014bbc] text-[14px] whitespace-nowrap">Process</p>
    </div>
  );
}

function Alert1() {
  return (
    <div className="bg-[#fafafa] relative rounded-[12px] shrink-0 w-full" data-name="Alert">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center p-[16px] relative w-full">
          <div className="relative rounded-[9999px] shrink-0 size-[20px]" data-name="Featured icon outline">
            <OutlineInner1 />
            <OutlineOuter1 />
            <div className="absolute inset-0 overflow-clip" data-name="info-circle">
              <div className="absolute inset-[8.33%]" data-name="Icon">
                <div className="absolute inset-[-5%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                    <path d={svgPaths.p1f3a5600} id="Icon" stroke="var(--stroke-0, #0060F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <TextAndSupportingText1 />
          </div>
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
            <TextPadding5 />
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                <div className="absolute inset-[-8.33%_-16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 11.6667">
                    <path d={svgPaths.p324d0480} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="List">
      <Alert />
      <Alert1 />
    </div>
  );
}

function Tasks() {
  return (
    <div className="bg-white relative rounded-[20px] self-stretch shrink-0 w-[741px]" data-name="Tasks">
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-[12px] pt-[20px] px-[12px] relative size-full">
        <div className="relative shrink-0 w-full" data-name="Title">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center justify-between px-[6px] relative w-full">
              <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
                <p className="leading-[20px]">Tasks</p>
              </div>
              <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
                <TextPadding3 />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="chevron-right">
                  <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-11.11%_-22.22%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.33333 7.33333">
                        <path d={svgPaths.p1db3a00} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <List1 />
      </div>
    </div>
  );
}

function TextPadding6() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#014bbc] text-[12px] whitespace-nowrap">Create Account</p>
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[136px]" data-name="Name">
      <p className="flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[18px] min-h-px min-w-px not-italic relative text-[#181d27] text-[12px]">Account name with max characters of 40</p>
    </div>
  );
}

function HorizontalContainer1() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Horizontal container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function HeadingAndIcon5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <Name />
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <HorizontalContainer1 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">{`USD `}</p>
      </div>
    </div>
  );
}

function Amount12() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">$4,985,635.63</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$4,985,635.63</p>
    </div>
  );
}

function Action() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Action">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
              <path d={svgPaths.p3ec8f700} id="Icon" stroke="var(--stroke-0, #535862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content7() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon5 />
          <Amount12 />
          <div className="flex flex-row items-center self-stretch">
            <Action />
          </div>
        </div>
      </div>
    </div>
  );
}

function Name1() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Name">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#181d27] text-[12px] whitespace-nowrap">BTC Account</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[1.72%_1.72%_1.73%_1.72%]" data-name="Horizontal container">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.4489 15.4483">
        <g id="Group">
          <path d={svgPaths.p1980e400} fill="var(--fill-0, #0052B4)" id="Vector" />
          <path d={svgPaths.p17a1eb71} fill="var(--fill-0, #0052B4)" id="Vector_2" />
          <path d={svgPaths.p2196b680} fill="var(--fill-0, #0052B4)" id="Vector_3" />
          <path d={svgPaths.pd626600} fill="var(--fill-0, #0052B4)" id="Vector_4" />
          <path d={svgPaths.p8861280} fill="var(--fill-0, #0052B4)" id="Vector_5" />
          <path d={svgPaths.p13c2ee80} fill="var(--fill-0, #0052B4)" id="Vector_6" />
          <path d={svgPaths.p11957d00} fill="var(--fill-0, #0052B4)" id="Vector_7" />
          <path d={svgPaths.pd61cd00} fill="var(--fill-0, #0052B4)" id="Vector_8" />
        </g>
      </svg>
    </div>
  );
}

function HeadingAndIcon6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <Name1 />
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="GB">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group3 />
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <g id="Group">
              <path d={svgPaths.p1e3c4080} fill="var(--fill-0, #D80027)" id="Vector" />
              <path d={svgPaths.p10d8d400} fill="var(--fill-0, #D80027)" id="Vector_2" />
              <path d={svgPaths.p3d1e6880} fill="var(--fill-0, #D80027)" id="Vector_3" />
              <path d={svgPaths.p14fdcd00} fill="var(--fill-0, #D80027)" id="Vector_4" />
              <path d={svgPaths.p371b00} fill="var(--fill-0, #D80027)" id="Vector_5" />
            </g>
          </svg>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">GBP</p>
      </div>
    </div>
  );
}

function Amount13() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">£200,751.57</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$153,053.48</p>
    </div>
  );
}

function Action1() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Action">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
              <path d={svgPaths.p3ec8f700} id="Icon" stroke="var(--stroke-0, #535862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon6 />
          <Amount13 />
          <div className="flex flex-row items-center self-stretch">
            <Action1 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Name2() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Name">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#181d27] text-[12px] whitespace-nowrap">{`External Agency `}</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-0 mask-intersect mask-luminance mask-no-clip mask-no-repeat mask-position-[0px_0px] mask-size-[24px_24px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Group">
          <path d="M0 0H16V16H0V0Z" fill="var(--fill-0, #0052B4)" id="Vector" />
          <path d={svgPaths.p38f5b2f2} fill="var(--fill-0, #FFDA44)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function MaskGroup1() {
  return (
    <div className="absolute contents inset-0" data-name="Mask group">
      <Group4 />
    </div>
  );
}

function HeadingAndIcon7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Heading and icon">
      <Name2 />
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="EU">
          <MaskGroup1 />
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">EUR</p>
      </div>
    </div>
  );
}

function Amount14() {
  return (
    <div className="content-stretch flex flex-col items-end not-italic relative shrink-0 w-[114px] whitespace-nowrap" data-name="Amount">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">€120,596.41</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] relative shrink-0 text-[#535862] text-[10px]">$139,044.04</p>
    </div>
  );
}

function Action2() {
  return (
    <div className="content-stretch flex h-full items-center relative shrink-0" data-name="Action">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.33333 9.33333">
              <path d={svgPaths.p3ec8f700} id="Icon" stroke="var(--stroke-0, #535862)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center p-[6px] relative w-full">
          <HeadingAndIcon7 />
          <Amount14 />
          <div className="flex flex-row items-center self-stretch">
            <Action2 />
          </div>
        </div>
      </div>
    </div>
  );
}

function TextPadding7() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] not-italic relative shrink-0 text-[#014bbc] text-[10px] whitespace-nowrap">View all</p>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="List">
      <div className="bg-white h-[54px] relative rounded-[16px] shrink-0 w-full" data-name="Account 2">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content7 />
          </div>
        </div>
      </div>
      <div className="bg-white h-[54px] relative rounded-[16px] shrink-0 w-full" data-name="Account 6">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content8 />
          </div>
        </div>
      </div>
      <div className="bg-white h-[54px] relative rounded-[16px] shrink-0 w-full" data-name="Account 3">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[16px]" />
        <div className="flex flex-col justify-center size-full">
          <div className="content-stretch flex flex-col gap-[8px] items-start justify-center p-[6px] relative size-full">
            <Content9 />
          </div>
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="Buttons/Button">
        <TextPadding7 />
        <div className="overflow-clip relative shrink-0 size-[12px]" data-name="chevron-right">
          <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
            <div className="absolute inset-[-11.11%_-22.22%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.33333 7.33333">
                <path d={svgPaths.p1db3a00} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Accounts() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[20px]" data-name="Accounts">
      <div className="content-stretch flex flex-col gap-[12px] items-start pb-[12px] pt-[20px] px-[12px] relative w-full">
        <div className="relative shrink-0 w-full" data-name="Title">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center justify-between px-[6px] relative w-full">
              <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
                <p className="leading-[20px]">Accounts</p>
              </div>
              <div className="bg-white relative rounded-[9999px] shrink-0" data-name="Buttons/Button">
                <div className="content-stretch flex items-center justify-center overflow-clip px-[6px] py-[4px] relative rounded-[inherit]">
                  <div className="overflow-clip relative shrink-0 size-[16px]" data-name="plus">
                    <div className="absolute inset-[20.83%]" data-name="Icon">
                      <div className="absolute inset-[-7.13%_-7.12%_-7.12%_-7.13%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6633 10.6633">
                          <path d={svgPaths.p4b436e0} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                        </svg>
                      </div>
                    </div>
                  </div>
                  <TextPadding6 />
                </div>
                <div aria-hidden="true" className="absolute border border-[#0060f0] border-solid inset-0 pointer-events-none rounded-[9999px]" />
              </div>
            </div>
          </div>
        </div>
        <List2 />
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Section">
      <Tasks />
      <Accounts />
    </div>
  );
}

function TextPadding8() {
  return (
    <div className="content-stretch flex items-center justify-center px-[6px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#014bbc] text-[12px] whitespace-nowrap">Create Transfer</p>
    </div>
  );
}

function HeadingAndIcon8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#181d27] text-[12px]">Total Money in last 30 days</p>
    </div>
  );
}

function NumberAndBadge1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">$523,510.00</p>
    </div>
  );
}

function Info() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="Info">
      <HeadingAndIcon8 />
      <NumberAndBadge1 />
    </div>
  );
}

function Content10() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center p-[6px] relative w-full">
          <Info />
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                <div className="absolute inset-[-8.33%_-16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 11.6667">
                    <path d={svgPaths.p324d0480} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingAndIcon9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#181d27] text-[12px]">Total Money out last 30 days</p>
    </div>
  );
}

function NumberAndBadge2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">$200,751.57</p>
    </div>
  );
}

function Info1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="Info">
      <HeadingAndIcon9 />
      <NumberAndBadge2 />
    </div>
  );
}

function Content11() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center p-[6px] relative w-full">
          <Info1 />
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                <div className="absolute inset-[-8.33%_-16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 11.6667">
                    <path d={svgPaths.p324d0480} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeadingAndIcon10() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-h-px min-w-px not-italic relative text-[#181d27] text-[12px]">{`Number of beneficiaries `}</p>
    </div>
  );
}

function NumberAndBadge3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">9</p>
    </div>
  );
}

function Info2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="Info">
      <HeadingAndIcon10 />
      <NumberAndBadge3 />
    </div>
  );
}

function Content12() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center p-[6px] relative w-full">
          <Info2 />
          <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
            <div className="overflow-clip relative shrink-0 size-[20px]" data-name="chevron-right">
              <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                <div className="absolute inset-[-8.33%_-16.67%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.66667 11.6667">
                    <path d={svgPaths.p324d0480} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="List">
      <div className="bg-[#fafafa] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Metric item">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[6px] relative w-full">
          <Content10 />
        </div>
      </div>
      <div className="bg-[#fafafa] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Metric item">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[6px] relative w-full">
          <Content11 />
        </div>
      </div>
      <div className="bg-[#fafafa] flex-[1_0_0] min-h-px min-w-px relative rounded-[16px]" data-name="Metric item">
        <div className="content-stretch flex flex-col gap-[8px] items-start p-[6px] relative w-full">
          <Content12 />
        </div>
      </div>
    </div>
  );
}

function HeadingAndIcon11() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#181d27] text-[12px] whitespace-nowrap">Monthly Cash Flow</p>
    </div>
  );
}

function NumberAndBadge4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">$37,402,710.52</p>
    </div>
  );
}

function Info3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px min-w-px relative" data-name="Info">
      <HeadingAndIcon11 />
      <NumberAndBadge4 />
    </div>
  );
}

function LegendSeries() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Legend series">
      <div className="relative shrink-0 size-[8px]" data-name="Color">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <g id="Color">
            <circle cx="4" cy="4" fill="var(--fill-0, #014BBC)" r="4" />
            <circle cx="4" cy="4" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#535862] text-[14px] whitespace-nowrap">Money in</p>
    </div>
  );
}

function LegendSeries1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="Legend series">
      <div className="relative shrink-0 size-[8px]" data-name="Color">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
          <g id="Color">
            <circle cx="4" cy="4" fill="var(--fill-0, #3385FF)" r="4" />
            <circle cx="4" cy="4" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </svg>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#535862] text-[14px] whitespace-nowrap">Money out</p>
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex gap-[8px] items-end relative shrink-0 w-full" data-name="Header">
      <Info3 />
      <div className="content-stretch flex gap-[12px] items-start relative shrink-0" data-name="_Legend">
        <LegendSeries />
        <LegendSeries1 />
      </div>
    </div>
  );
}

function Amount15() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$38M</p>
    </div>
  );
}

function Divider6() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount16() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$30M</p>
    </div>
  );
}

function Divider7() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount17() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$20M</p>
    </div>
  );
}

function Divider8() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$15M</p>
    </div>
  );
}

function Divider9() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount19() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$10M</p>
    </div>
  );
}

function Divider10() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Amount20() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-[16px]" data-name="Amount">
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-right w-[40px]">$5M</p>
    </div>
  );
}

function Divider11() {
  return (
    <div className="flex-[1_0_0] h-px min-h-px min-w-px relative" data-name="Divider">
      <div className="absolute bottom-0 left-0 right-0 top-full" data-name="Divider">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1057 1">
            <line id="Divider" stroke="var(--stroke-0, #F5F5F5)" strokeLinecap="round" x1="0.5" x2="1056.5" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Bar() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar1() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[154px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 154">
          <path d={svgPaths.p11330280} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar2() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[148px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 148">
          <path d={svgPaths.p2d05d000} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar3() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[156px] relative shrink-0 w-[7px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 156">
          <path d={svgPaths.p26fd6780} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar4() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[172px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 172">
          <path d={svgPaths.p1d680900} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar5() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[130px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 130">
          <path d={svgPaths.p315af600} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar6() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[118px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 118">
          <path d={svgPaths.pae0a900} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar7() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[161px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 161">
          <path d={svgPaths.p809c200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar8() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[133px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 133">
          <path d={svgPaths.p23e9a380} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar9() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[175px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 175">
          <path d={svgPaths.p3c57e600} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[127px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 127">
          <path d={svgPaths.p1169fd00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar10() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[166px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 166">
          <path d={svgPaths.p28934100} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[127px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 127">
          <path d={svgPaths.p1169fd00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar11() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[127px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 127">
          <path d={svgPaths.p1169fd00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar12() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar13() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[164px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 164">
          <path d={svgPaths.p2d45b780} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar14() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[69px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 69">
          <path d={svgPaths.p5c7c00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar15() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[129px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 129">
          <path d={svgPaths.p7fab400} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[103px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 103">
          <path d={svgPaths.p1f8a1000} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar16() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[103px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 103">
          <path d={svgPaths.p1f8a1000} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar17() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[155px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 155">
          <path d={svgPaths.p36fc6a00} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[103px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 103">
          <path d={svgPaths.p1f8a1000} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar18() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[164px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 164">
          <path d={svgPaths.p2d45b780} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[38px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 38">
          <path d={svgPaths.p2477d780} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar19() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[38px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 38">
          <path d={svgPaths.p2477d780} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar20() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[38px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 38">
          <path d={svgPaths.p2477d780} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar21() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[164px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 164">
          <path d={svgPaths.p2d45b780} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar22() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[164px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 164">
          <path d={svgPaths.p2d45b780} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar23() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[155px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 155">
          <path d={svgPaths.p36fc6a00} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar24() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[129px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 129">
          <path d={svgPaths.p7fab400} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar25() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar26() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[129px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 129">
          <path d={svgPaths.p7fab400} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[58px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 58">
          <path d={svgPaths.p12555880} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar27() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar28() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[144px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 144">
          <path d={svgPaths.p3537f200} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Bar29() {
  return (
    <div className="content-stretch flex gap-[2px] h-full items-end relative shrink-0" data-name="Bar">
      <div className="h-[155px] relative shrink-0 w-[8px]" data-name="Series 1">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 155">
          <path d={svgPaths.p36fc6a00} fill="var(--fill-0, #014BBC)" id="Series 1" />
        </svg>
      </div>
      <div className="h-[102px] relative shrink-0 w-[8px]" data-name="Series 2">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 102">
          <path d={svgPaths.p32a80a00} fill="var(--fill-0, #3385FF)" id="Series 2" />
        </svg>
      </div>
    </div>
  );
}

function Chart3() {
  return (
    <div className="absolute content-stretch flex inset-0 items-end justify-between overflow-clip px-[4px]" data-name="Chart">
      <Bar />
      <Bar1 />
      <Bar2 />
      <Bar3 />
      <Bar4 />
      <Bar5 />
      <Bar6 />
      <Bar7 />
      <Bar8 />
      <Bar9 />
      <Bar10 />
      <Bar11 />
      <Bar12 />
      <Bar13 />
      <Bar14 />
      <Bar15 />
      <Bar16 />
      <Bar17 />
      <Bar18 />
      <Bar19 />
      <Bar20 />
      <Bar21 />
      <Bar22 />
      <Bar23 />
      <Bar24 />
      <Bar25 />
      <Bar26 />
      <Bar27 />
      <Bar28 />
      <Bar29 />
    </div>
  );
}

function ChartData() {
  return (
    <div className="h-[192px] overflow-clip relative shrink-0 w-full" data-name="_Chart data">
      <Chart3 />
    </div>
  );
}

function Chart2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[45px] top-0 w-[1052px]" data-name="Chart">
      <ChartData />
      <div className="content-stretch flex font-['Inter:Regular',sans-serif] font-normal gap-[14px] items-center leading-[18px] not-italic relative shrink-0 text-[#535862] text-[12px] text-center w-full" data-name="_X-axis">
        <p className="flex-[1_0_0] min-h-px min-w-px relative">01</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">02</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">03</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">04</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">05</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">06</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">07</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">08</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">09</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">10</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">11</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">12</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">13</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">14</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">15</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">16</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">17</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">18</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">19</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">20</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">21</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">22</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">23</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">24</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">25</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">26</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">27</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">28</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">29</p>
        <p className="flex-[1_0_0] min-h-px min-w-px relative">30</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[210px] relative shrink-0 w-full">
      <div className="absolute content-stretch flex flex-col h-[192px] items-start justify-between left-0 top-0 w-[1097px]" data-name="_Y-axis">
        <div className="content-stretch flex gap-[24px] h-[22px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount15 />
          <Divider6 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount16 />
          <Divider7 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount17 />
          <Divider8 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount18 />
          <Divider9 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount19 />
          <Divider10 />
        </div>
        <div className="content-stretch flex gap-[24px] h-[17px] items-center relative shrink-0 w-full" data-name="_Y-axis line">
          <Amount20 />
          <Divider11 />
        </div>
      </div>
      <Chart2 />
    </div>
  );
}

function Chart1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-start p-[12px] relative rounded-[12px] shrink-0 w-[1121px]" data-name="Chart">
      <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Header1 />
      <Frame1 />
    </div>
  );
}

function HeadingAndIcon12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#181d27] text-[12px] whitespace-nowrap">Total money in for last 30 days</p>
    </div>
  );
}

function NumberAndBadge5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">$23,532,352.33</p>
    </div>
  );
}

function Info4() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] h-[48px] items-start relative shrink-0 w-full" data-name="Info">
      <HeadingAndIcon12 />
      <NumberAndBadge5 />
    </div>
  );
}

function Dot() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #0060F0)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">56.5%</span>
        <span className="leading-[20px]">{` Sales`}</span>
      </p>
    </div>
  );
}

function Dot1() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #0D6EFF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot1 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">43.8%</span>
        <span className="leading-[20px]">{` Europe`}</span>
      </p>
    </div>
  );
}

function Dot2() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #3385FF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot2 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">11.6%</span>
        <span className="leading-[20px]">{` BTC Account`}</span>
      </p>
    </div>
  );
}

function Chart4() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[12px] relative rounded-[12px] shrink-0 w-[554.5px]" data-name="Chart">
      <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Info4 />
      <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Pie chart">
        <div className="relative shrink-0 size-[280px]" data-name="_Pie chart">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 280 280">
            <path d={svgPaths.p372b1280} fill="var(--fill-0, #E9EAEB)" id="Background" />
          </svg>
          <div className="absolute bottom-[57.73%] left-1/2 right-[2.45%] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 133.148 118.369">
              <path d={svgPaths.p3e03c680} fill="var(--fill-0, #0060F0)" id="Series 1" />
            </svg>
          </div>
          <div className="absolute inset-[34.55%_0_0_34.55%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 183.262 183.262">
              <path d={svgPaths.p2540180} fill="var(--fill-0, #0060F0)" id="Series 2" />
            </svg>
          </div>
          <div className="absolute inset-[64.69%_57.73%_2.45%_9.55%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91.6312 92.003">
              <path d={svgPaths.p820200} fill="var(--fill-0, #0D6EFF)" id="Series 3" />
            </svg>
          </div>
          <div className="absolute inset-[43.73%_70.23%_20.61%_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83.3692 99.8366">
              <path d={svgPaths.p12ac7400} fill="var(--fill-0, #0D6EFF)" id="Series 4" />
            </svg>
          </div>
          <div className="absolute inset-[2.5%_57.81%_53.05%_0.37%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 117.093 124.465">
              <path d={svgPaths.p268ff180} fill="var(--fill-0, #0D6EFF)" id="Series 5" />
            </svg>
          </div>
          <div className="absolute inset-[0_49.65%_73.71%_34.13%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.4 73.6173">
              <path d={svgPaths.pf702380} fill="var(--fill-0, #99C2FF)" id="Series 6" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="_Legend">
          <LegendSeries2 />
          <LegendSeries3 />
          <LegendSeries4 />
        </div>
      </div>
    </div>
  );
}

function HeadingAndIcon13() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="Heading and icon">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#181d27] text-[12px] whitespace-nowrap">Total money out for last 30 days</p>
    </div>
  );
}

function NumberAndBadge6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Number and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[28px] not-italic relative shrink-0 text-[#181d27] text-[18px] w-full">$13,870,358.63</p>
    </div>
  );
}

function Info5() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] h-[48px] items-start relative shrink-0 w-full" data-name="Info">
      <HeadingAndIcon13 />
      <NumberAndBadge6 />
    </div>
  );
}

function Dot3() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #0060F0)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot3 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">39.6%</span>
        <span className="leading-[20px]">{` Payroll`}</span>
      </p>
    </div>
  );
}

function Dot4() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #0D6EFF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot4 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">20.4%</span>
        <span className="leading-[20px]">{` External Agency`}</span>
      </p>
    </div>
  );
}

function Dot5() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #3385FF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries7() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot5 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">19.3%</span>
        <span className="leading-[20px]">{` Marketing`}</span>
      </p>
    </div>
  );
}

function Dot6() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #66A3FF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries8() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="Legend series">
      <Dot6 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">17.8%</span>
        <span className="leading-[20px]">{` BTC Account`}</span>
      </p>
    </div>
  );
}

function Dot7() {
  return (
    <div className="h-[14px] relative shrink-0 w-[8px]" data-name="Dot">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
        <g id="Dot">
          <g id="Color">
            <circle cx="4" cy="10" fill="var(--fill-0, #99C2FF)" r="4" />
            <circle cx="4" cy="10" r="3.75" stroke="var(--stroke-0, black)" strokeOpacity="0.1" strokeWidth="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LegendSeries9() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-name="Legend series">
      <Dot7 />
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#535862] text-[0px] text-[14px] whitespace-nowrap">
        <span className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px]">3.4%</span>
        <span className="leading-[20px]">{` USDT Payments`}</span>
      </p>
    </div>
  );
}

function Chart5() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start p-[12px] relative rounded-[12px] shrink-0 w-[554.5px]" data-name="Chart">
      <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Info5 />
      <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full" data-name="Pie chart">
        <div className="relative shrink-0 size-[280px]" data-name="_Pie chart">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 280 280">
            <path d={svgPaths.p372b1280} fill="var(--fill-0, #E9EAEB)" id="Background" />
          </svg>
          <div className="absolute bottom-[3.23%] left-1/2 right-0 top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 140 270.959">
              <path d={svgPaths.p9f54e00} fill="var(--fill-0, #0060F0)" id="Series 1" />
            </svg>
          </div>
          <div className="absolute inset-[70.04%_31.13%_0_20.1%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 136.561 83.8994">
              <path d={svgPaths.p1b6f2600} fill="var(--fill-0, #0D6EFF)" id="Series 2" />
            </svg>
          </div>
          <div className="absolute inset-[64.69%_57.73%_2.45%_9.55%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91.6312 92.003">
              <path d={svgPaths.p820200} fill="var(--fill-0, #0D6EFF)" id="Series 3" />
            </svg>
          </div>
          <div className="absolute inset-[24.47%_70.23%_20.61%_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 83.3688 153.785">
              <path d={svgPaths.p68efd00} fill="var(--fill-0, #3385FF)" id="Series 4" />
            </svg>
          </div>
          <div className="absolute inset-[2.29%_57.49%_62.42%_6.61%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100.528 98.789">
              <path d={svgPaths.p35137040} fill="var(--fill-0, #66A3FF)" id="Series 5" />
            </svg>
          </div>
          <div className="absolute inset-[0_49.65%_73.71%_34.13%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45.4 73.6173">
              <path d={svgPaths.pf702380} fill="var(--fill-0, #99C2FF)" id="Series 6" />
            </svg>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="_Legend">
          <LegendSeries5 />
          <LegendSeries6 />
          <LegendSeries7 />
          <LegendSeries8 />
          <LegendSeries9 />
        </div>
      </div>
    </div>
  );
}

function List4() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="List">
      <Chart4 />
      <Chart5 />
    </div>
  );
}

function Content13() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-name="Content">
      <Chart1 />
      <List4 />
    </div>
  );
}

function Tasks1() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-start pb-[12px] pt-[20px] px-[12px] relative rounded-[20px] shrink-0 w-[1145px]" data-name="Tasks">
      <div className="relative shrink-0 w-full" data-name="Title">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center justify-between px-[6px] relative w-full">
            <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
              <p className="leading-[20px]">Transfers</p>
            </div>
            <div className="bg-white relative rounded-[9999px] shrink-0" data-name="Buttons/Button">
              <div className="content-stretch flex items-center justify-center overflow-clip px-[6px] py-[4px] relative rounded-[inherit]">
                <div className="overflow-clip relative shrink-0 size-[16px]" data-name="switch-horizontal-02">
                  <div className="absolute inset-[12.5%_16.67%]" data-name="Icon">
                    <div className="absolute inset-[-5.54%_-6.23%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9967 13.33">
                        <path d={svgPaths.p3a0c4000} id="Icon" stroke="var(--stroke-0, #0060F0)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33" />
                      </svg>
                    </div>
                  </div>
                </div>
                <TextPadding8 />
              </div>
              <div aria-hidden="true" className="absolute border border-[#0060f0] border-solid inset-0 pointer-events-none rounded-[9999px]" />
            </div>
          </div>
        </div>
      </div>
      <List3 />
      <Content13 />
    </div>
  );
}

function TextPadding9() {
  return (
    <div className="content-stretch flex items-center justify-center px-[4px] relative shrink-0" data-name="Text padding">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[12px] not-italic relative shrink-0 text-[#014bbc] text-[10px] whitespace-nowrap">View all</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center overflow-clip relative rounded-[12px] shrink-0 w-full" data-name="Frame">
      <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center max-h-[40px] px-[24px] py-[8px] relative shrink-0 w-[374px]" data-name="Table header cell">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="_Table header label">
          <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">Transfer to</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Help icon">
            <div className="absolute inset-[16.67%_29.17%]" data-name="Icon">
              <div className="absolute inset-[-7.03%_-11.25%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 12.1667">
                  <path d={svgPaths.p307abe40} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center max-h-[40px] px-[24px] py-[8px] relative shrink-0 w-[220px]" data-name="Table header cell">
        <div className="content-stretch flex items-center relative shrink-0" data-name="_Table header label">
          <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">Account</p>
        </div>
      </div>
      <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center max-h-[40px] px-[12px] py-[8px] relative shrink-0 w-[126px]" data-name="Table header cell">
        <div className="content-stretch flex items-center relative shrink-0" data-name="_Table header label">
          <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">Transfer type</p>
        </div>
      </div>
      <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center max-h-[40px] px-[24px] py-[8px] relative shrink-0 w-[170px]" data-name="Table header cell">
        <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="_Table header label">
          <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">Amount</p>
          <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Help icon">
            <div className="absolute inset-[16.67%_29.17%]" data-name="Icon">
              <div className="absolute inset-[-7.03%_-11.25%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.16667 12.1667">
                  <path d={svgPaths.p307abe40} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#fafafa] content-stretch flex h-[40px] items-center max-h-[40px] px-[24px] py-[8px] relative shrink-0 w-[154px]" data-name="Table header cell">
        <div className="content-stretch flex items-center relative shrink-0" data-name="_Table header label">
          <p className="font-['Inter:Semibold',sans-serif] leading-[18px] not-italic relative shrink-0 text-[#717680] text-[12px] whitespace-nowrap">Status</p>
        </div>
      </div>
      <div className="bg-[#fafafa] h-[40px] max-h-[40px] shrink-0 w-[87px]" data-name="Table header cell" />
    </div>
  );
}

function TextAndSupportingText2() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Nextara Global Corp</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">NG</p>
        <div className="absolute bottom-[-2px] right-[-2px] size-[14px]" data-name="Logomark">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <g id="Group">
              <path d={svgPaths.p337bf200} fill="var(--fill-0, #7F56D9)" id="Rectangle" />
              <path clipRule="evenodd" d={svgPaths.p1e051f78} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
            </g>
          </svg>
        </div>
      </div>
      <TextAndSupportingText2 />
    </div>
  );
}

function Badges() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Badges">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="AE">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <div className="absolute inset-[67.39%_3.11%_0_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p358a5780} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[0_3.11%_67.39%_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p27085c20} fill="var(--fill-0, #6DA544)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.21741 15.0048">
              <path d={svgPaths.p3f94cf00} fill="var(--fill-0, #A2001D)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">AED</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <Badges />
    </div>
  );
}

function TableCell() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame4 />
    </div>
  );
}

function TextAndSupportingText3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText5() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Arlene McCoy</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText5 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group5 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell1() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame5 />
    </div>
  );
}

function TextAndSupportingText6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText8() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Nextara Global Corp</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText2() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">NG</p>
        <div className="absolute bottom-[-2px] right-[-2px] size-[14px]" data-name="Logomark">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <g id="Group">
              <path d={svgPaths.p337bf200} fill="var(--fill-0, #7F56D9)" id="Rectangle" />
              <path clipRule="evenodd" d={svgPaths.p1e051f78} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
            </g>
          </svg>
        </div>
      </div>
      <TextAndSupportingText8 />
    </div>
  );
}

function Badges1() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Badges">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="AE">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <div className="absolute inset-[67.39%_3.11%_0_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p358a5780} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[0_3.11%_67.39%_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p27085c20} fill="var(--fill-0, #6DA544)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.21741 15.0048">
              <path d={svgPaths.p3f94cf00} fill="var(--fill-0, #A2001D)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">AED</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <Badges1 />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame6 />
    </div>
  );
}

function TextAndSupportingText9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText11() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Nextara Global Corp</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText3() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">NG</p>
        <div className="absolute bottom-[-2px] right-[-2px] size-[14px]" data-name="Logomark">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <g id="Group">
              <path d={svgPaths.p337bf200} fill="var(--fill-0, #7F56D9)" id="Rectangle" />
              <path clipRule="evenodd" d={svgPaths.p1e051f78} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
            </g>
          </svg>
        </div>
      </div>
      <TextAndSupportingText11 />
    </div>
  );
}

function Badges2() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Badges">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="AE">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <div className="absolute inset-[67.39%_3.11%_0_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p358a5780} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[0_3.11%_67.39%_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p27085c20} fill="var(--fill-0, #6DA544)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.21741 15.0048">
              <path d={svgPaths.p3f94cf00} fill="var(--fill-0, #A2001D)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">AED</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <Badges2 />
    </div>
  );
}

function TableCell3() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame7 />
    </div>
  );
}

function TextAndSupportingText12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText14() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Nextara Global Corp</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText4() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">NG</p>
        <div className="absolute bottom-[-2px] right-[-2px] size-[14px]" data-name="Logomark">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
            <g id="Group">
              <path d={svgPaths.p337bf200} fill="var(--fill-0, #7F56D9)" id="Rectangle" />
              <path clipRule="evenodd" d={svgPaths.p1e051f78} fill="var(--fill-0, white)" fillRule="evenodd" id="Union" />
            </g>
          </svg>
        </div>
      </div>
      <TextAndSupportingText14 />
    </div>
  );
}

function Badges3() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Badges">
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="AE">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <div className="absolute inset-[67.39%_3.11%_0_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p358a5780} fill="var(--fill-0, black)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[0_3.11%_67.39%_28.26%]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.9806 5.21741">
              <path d={svgPaths.p27085c20} fill="var(--fill-0, #6DA544)" id="Vector" />
            </svg>
          </div>
          <div className="absolute inset-[3.11%_67.39%_3.11%_0]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.21741 15.0048">
              <path d={svgPaths.p3f94cf00} fill="var(--fill-0, #A2001D)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">AED</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <Badges3 />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame8 />
    </div>
  );
}

function TextAndSupportingText15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText17() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Savannah Nguyen</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText5() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText17 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group6 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell5() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame9 />
    </div>
  );
}

function TextAndSupportingText18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText20() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Cody Fisher</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText6() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText20 />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group7 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell6() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame10 />
    </div>
  );
}

function TextAndSupportingText21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText23() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Albert Flores</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText7() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText23 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group8 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell7() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame11 />
    </div>
  );
}

function TextAndSupportingText24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText26() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Floyd Miles</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText8() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText26 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group9 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell8() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame12 />
    </div>
  );
}

function TextAndSupportingText27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function TextAndSupportingText29() {
  return (
    <div className="content-stretch flex flex-col items-start not-italic relative shrink-0 whitespace-nowrap" data-name="Text and supporting text">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] relative shrink-0 text-[#181d27] text-[14px]">Guy Hawkins</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] relative shrink-0 text-[#535862] text-[12px]">3:42AM 12/05/2025</p>
    </div>
  );
}

function AvatarAndText9() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="Avatar and text">
      <div className="relative rounded-[9999px] shrink-0 size-[40px]" data-name="Avatar">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[9999px]">
          <div className="absolute bg-[#cfcbdc] inset-0 rounded-[9999px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[9999px] size-full" src={imgAvatar} />
        </div>
        <div className="overflow-clip relative rounded-[inherit] size-full">
          <p className="-translate-x-1/2 absolute font-['Inter:Semibold',sans-serif] leading-[24px] left-1/2 not-italic text-[#717680] text-[16px] text-center top-[calc(50%-12px)] w-[40px]">OR</p>
        </div>
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      </div>
      <TextAndSupportingText29 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[10.87%_0_0_1.72%]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.7241 14.2613">
        <g id="Horizontal container">
          <path d={svgPaths.p21858c80} fill="var(--fill-0, #D80027)" id="Vector" />
          <path d={svgPaths.p2c294a80} fill="var(--fill-0, #D80027)" id="Vector_2" />
          <path d={svgPaths.p16ffc7f0} fill="var(--fill-0, #D80027)" id="Vector_3" />
          <path d={svgPaths.p3d269b00} fill="var(--fill-0, #D80027)" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-h-px min-w-px relative" data-name="Frame">
      <p className="font-['Inter:Semibold',sans-serif] leading-[18px] min-w-full not-italic relative shrink-0 text-[#181d27] text-[12px] w-[min-content]">Company Spendings</p>
      <div className="bg-[#fafafa] content-stretch flex gap-[4px] items-center pl-[3px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
        <div aria-hidden="true" className="absolute border border-[#e9eaeb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
        <div className="overflow-clip relative shrink-0 size-[16px]" data-name="US">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p30769300} fill="var(--fill-0, #F0F0F0)" id="Vector" />
          </svg>
          <Group10 />
          <div className="absolute bottom-1/2 left-0 right-1/2 top-0" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 8">
              <path d={svgPaths.p12a22d00} fill="var(--fill-0, #0052B4)" id="Vector" />
            </svg>
          </div>
        </div>
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#414651] text-[12px] text-center whitespace-nowrap">USD</p>
      </div>
    </div>
  );
}

function TableCell9() {
  return (
    <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[220px]" data-name="Table cell">
      <Frame13 />
    </div>
  );
}

function TextAndSupportingText30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">Outgoing</p>
    </div>
  );
}

function TextAndSupportingText31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Text and supporting text">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[20px] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">-$2,000</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Frame">
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="Table cell">
              <AvatarAndText />
            </div>
            <TableCell />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText3 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText4 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText1 />
            </div>
            <TableCell1 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText6 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText7 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="Table cell">
              <AvatarAndText2 />
            </div>
            <TableCell2 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText9 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText10 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="Table cell">
              <AvatarAndText3 />
            </div>
            <TableCell3 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText12 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText13 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#fef3f2] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#fecdca] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="x">
                  <div className="absolute inset-[29.17%]" data-name="Icon">
                    <div className="absolute inset-[-15%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.5 6.5">
                        <path d={svgPaths.p3531bc40} id="Icon" stroke="var(--stroke-0, #F04438)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#b42318] text-[12px] text-center whitespace-nowrap">Declined</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="Table cell">
              <AvatarAndText4 />
            </div>
            <TableCell4 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText15 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText16 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#fffaeb] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#fedf89] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="clock">
                  <div className="absolute inset-[8.33%]" data-name="Icon">
                    <div className="absolute inset-[-7.5%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.5 11.5">
                        <path d={svgPaths.p23081000} id="Icon" stroke="var(--stroke-0, #F79009)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#b54708] text-[12px] text-center whitespace-nowrap">Pending</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText5 />
            </div>
            <TableCell5 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText18 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText19 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText6 />
            </div>
            <TableCell6 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText21 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText22 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText7 />
            </div>
            <TableCell7 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText24 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText25 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText8 />
            </div>
            <TableCell8 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText27 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText28 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white h-[68px] relative rounded-[10px] shrink-0 w-full" data-name="List">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center pr-[20px] py-[12px] relative size-full">
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[374px]" data-name="User Information">
              <AvatarAndText9 />
            </div>
            <TableCell9 />
            <div className="content-stretch flex gap-[4px] h-[72px] items-center max-h-[72px] px-[12px] py-[16px] relative shrink-0 w-[126px]" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Table cell lead action">
                <div className="absolute inset-[29.17%]" data-name="Icon">
                  <div className="absolute inset-[-12%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.3333 10.3333">
                      <path d={svgPaths.p303f00} id="Icon" stroke="var(--stroke-0, #D92D20)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
              <TextAndSupportingText30 />
            </div>
            <div className="content-stretch flex gap-[12px] h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <TextAndSupportingText31 />
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] px-[24px] py-[16px] relative shrink-0 w-[170px]" data-name="Table cell">
              <div className="bg-[#ecfdf3] content-stretch flex gap-[2px] items-center pl-[6px] pr-[8px] py-[2px] relative rounded-[9999px] shrink-0" data-name="Badge">
                <div aria-hidden="true" className="absolute border border-[#abefc6] border-solid inset-0 pointer-events-none rounded-[9999px]" />
                <div className="overflow-clip relative shrink-0 size-[12px]" data-name="check">
                  <div className="absolute bottom-[29.17%] left-[16.67%] right-[16.67%] top-1/4" data-name="Icon">
                    <div className="absolute inset-[-13.64%_-9.38%]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.5 7">
                        <path d={svgPaths.p1c198100} id="Icon" stroke="var(--stroke-0, #17B26A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
                <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#067647] text-[12px] text-center whitespace-nowrap">Completed</p>
              </div>
            </div>
            <div className="content-stretch flex h-[72px] items-center max-h-[72px] opacity-0 p-[16px] relative shrink-0" data-name="Table cell">
              <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Dropdown">
                <div className="absolute inset-[12.5%]" data-name="Icon">
                  <div className="absolute inset-[-6.67%]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
                      <path d={svgPaths.p1a2c2b80} id="Icon" stroke="var(--stroke-0, #717680)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-name="Frame">
      <Frame2 />
      <Frame3 />
    </div>
  );
}

function TableUser() {
  return (
    <div className="bg-white relative rounded-[20px] shrink-0 w-full" data-name="Table/User">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[12px] items-center pb-[8px] pt-[12px] px-[8px] relative w-full">
          <div className="relative shrink-0 w-full" data-name="Title">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex items-center justify-between px-[6px] relative w-full">
                <div className="flex flex-col font-['Inter:Semibold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#181d27] text-[14px] whitespace-nowrap">
                  <p className="leading-[20px]">Recent Transactions</p>
                </div>
                <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0" data-name="Buttons/Button">
                  <TextPadding9 />
                  <div className="overflow-clip relative shrink-0 size-[12px]" data-name="chevron-right">
                    <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
                      <div className="absolute inset-[-11.11%_-22.22%]">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.33333 7.33333">
                          <path d={svgPaths.p1db3a00} id="Icon" stroke="var(--stroke-0, #0D6EFF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[calc(16.67%+23px)] py-[8px] top-0 w-[1145px]" data-name="Container">
      <Header />
      <Section />
      <Section1 />
      <Tasks1 />
      <div className="content-stretch flex flex-col h-[548px] items-start relative shrink-0 w-[1145px]" data-name="Home Lists">
        <TableUser />
      </div>
    </div>
  );
}

function TextAndBadge() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#181d27] text-[14px] text-ellipsis whitespace-nowrap">Dashboard</p>
    </div>
  );
}

function TextAndSupportingText32() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge />
    </div>
  );
}

function Content15() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText32 />
    </div>
  );
}

function TextAndBadge1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Fiat Accounts</p>
    </div>
  );
}

function TextAndSupportingText33() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge1 />
    </div>
  );
}

function Content16() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText33 />
    </div>
  );
}

function TextAndBadge2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">My Digital Assets</p>
    </div>
  );
}

function TextAndSupportingText34() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge2 />
    </div>
  );
}

function Content17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText34 />
    </div>
  );
}

function TextAndBadge3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Transfer</p>
    </div>
  );
}

function TextAndSupportingText35() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge3 />
    </div>
  );
}

function Content18() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText35 />
    </div>
  );
}

function TextAndBadge4() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Payment Link</p>
    </div>
  );
}

function TextAndSupportingText36() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge4 />
    </div>
  );
}

function Content19() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText36 />
    </div>
  );
}

function TextAndBadge5() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Cards</p>
    </div>
  );
}

function TextAndSupportingText37() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge5 />
    </div>
  );
}

function Content20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText37 />
    </div>
  );
}

function TextAndBadge6() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Statement</p>
    </div>
  );
}

function TextAndSupportingText38() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge6 />
    </div>
  );
}

function Content21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText38 />
    </div>
  );
}

function TextAndBadge7() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Settings</p>
    </div>
  );
}

function TextAndSupportingText39() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge7 />
    </div>
  );
}

function Content22() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText39 />
    </div>
  );
}

function NavMenuItem() {
  return (
    <div className="relative rounded-[10px] shrink-0 w-full" data-name="_Nav menu item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center p-[4px] relative w-full">
          <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
            <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="settings-01">
              <div className="absolute inset-[8.33%]" data-name="Icon">
                <div className="absolute inset-[-5%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                    <g id="Icon">
                      <path d={svgPaths.p32a34900} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                      <path d={svgPaths.p1d320d00} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <Content22 />
        </div>
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="Navigation">
      <div className="bg-white content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="pie-chart-03">
            <div className="absolute inset-[8.33%]" data-name="Icon">
              <div className="absolute inset-[-5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                  <path d={svgPaths.p1695e280} id="Icon" stroke="var(--stroke-0, #181D27)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content15 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="wallet-03">
            <div className="absolute inset-[12.5%]" data-name="Icon">
              <div className="absolute inset-[-5.56%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6667 16.6667">
                  <path d={svgPaths.p28a7aa00} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content16 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="currency-bitcoin">
            <div className="absolute inset-[8.33%_20.83%_8.33%_22.92%]" data-name="Icon">
              <div className="absolute inset-[-5%_-7.41%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.9167 18.3333">
                  <path d={svgPaths.p19479500} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content17 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="switch-horizontal-02">
            <div className="absolute inset-[12.5%_16.67%]" data-name="Icon">
              <div className="absolute inset-[-5.56%_-6.25%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 16.6667">
                  <path d={svgPaths.p1f0ac800} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content18 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="bank-note-03">
            <div className="absolute inset-[20.83%_8.33%]" data-name="Icon">
              <div className="absolute inset-[-7.14%_-5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 13.3333">
                  <path d={svgPaths.p2a9eda80} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content19 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="credit-card-02">
            <div className="absolute inset-[20.83%_8.33%]" data-name="Icon">
              <div className="absolute inset-[-7.14%_-5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 13.3333">
                  <path d={svgPaths.p2579c200} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content20 />
      </div>
      <div className="content-stretch flex gap-[6px] items-center p-[4px] relative rounded-[10px] shrink-0 w-[239px]" data-name="Nav Items">
        <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
          <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="file-05">
            <div className="absolute inset-[8.33%_16.67%]" data-name="Icon">
              <div className="absolute inset-[-5%_-6.25%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.0001 18.3334">
                  <path d={svgPaths.p1ede0c00} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        <Content21 />
      </div>
      <NavMenuItem />
    </div>
  );
}

function Content14() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full" data-name="Content">
      <div className="h-[34px] relative shrink-0 w-[54px]" data-name="Logo">
        <p className="absolute font-['Bricolage_Grotesque:ExtraBold',sans-serif] font-extrabold leading-[normal] left-0 text-[18px] text-white top-[6px] whitespace-nowrap" style={{ fontVariationSettings: "'opsz' 14, 'wdth' 100" }}>
          Bultra
        </p>
      </div>
      <Navigation />
    </div>
  );
}

function TextAndBadge8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Text and badge">
      <p className="font-['Inter:Semibold',sans-serif] leading-[20px] not-italic overflow-hidden relative shrink-0 text-[#f7f7f7] text-[14px] text-ellipsis whitespace-nowrap">Help Center</p>
    </div>
  );
}

function TextAndSupportingText40() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-full" data-name="Text and supporting text">
      <TextAndBadge8 />
    </div>
  );
}

function Content23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Content">
      <TextAndSupportingText40 />
    </div>
  );
}

function NavMenuItem1() {
  return (
    <div className="relative shrink-0 w-full" data-name="_Nav menu item">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[6px] items-center p-[4px] relative w-full">
          <div className="overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-name="Featured icon">
            <div className="absolute left-[10px] overflow-clip size-[20px] top-[10px]" data-name="help-circle">
              <div className="absolute inset-[8.33%]" data-name="Icon">
                <div className="absolute inset-[-5%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3333 18.3333">
                    <path d={svgPaths.p26f5300} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <Content23 />
        </div>
      </div>
    </div>
  );
}

export default function Component6Months() {
  return (
    <div className="bg-[#fafafa] relative size-full" data-name="6 Months">
      <Container />
      <div className="absolute bg-[#13161b] bottom-0 content-stretch flex flex-col items-start justify-between left-0 pb-[8px] pt-[16px] px-[8px] top-0 w-[255px]" data-name="Main Nav">
        <Content14 />
        <NavMenuItem1 />
      </div>
    </div>
  );
}