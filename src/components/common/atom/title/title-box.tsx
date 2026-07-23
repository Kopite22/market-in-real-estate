'use client';

import { ReactNode, useState, useRef } from 'react';
import { icons } from '@/assets/icons';
import { noMobileView, mobileView } from '@/lib/utils';

const TitleBox = ({
  title = '',
  mobileTitle = '',
  subText = '',
  icon = 'info',
  tootipPositionProps = { x: 0, y: 0 },
  tooltipText = <></>,
}: {
  title: string;
  mobileTitle: string;
  subText?: string;
  icon?: string;
  tootipPositionProps?: { x: number; y: number };
  tooltipText?: ReactNode;
}) => {
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState<any>({
    top: 0,
    left: 0,
  });
  const [addClassToolTipPointer, setaddClassToolTipPointer] = useState('');

  const iconRef = useRef<HTMLImageElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const tooltipPointerRef = useRef<HTMLDivElement | null>(null);

  const showTooltip: any = () => {
    if (!iconRef.current) return;

    const tooltip = tooltipRef.current;
    const rect = iconRef.current.getBoundingClientRect();
    const vw = window.innerWidth;

    // 아래로 tooltip 표기 (오른쪽 공간 부족 이슈)
    if (rect.right + 550 > vw) {
      // const iconCenterX = rect.left + rect.width / 2;    // icon 가운데 위치
      const iconCenterX = rect.right + 25;
      let left = iconCenterX;
      let top = rect.bottom + 30;
      let transform = 'translateX(-100%)';
      setaddClassToolTipPointer('rotate-45 top-[-2%] right-1');
      setTooltipPosition({ top, left, transform });
    } else {
      // [오른쪽으로 tooltip 표기
      let left = rect.right + tootipPositionProps.x;
      let top = rect.top + +tootipPositionProps.y;
      // let left = rect.right + 30;
      // let top = rect.top - 20;
      setaddClassToolTipPointer('rotate-45 top-[20%] left-[-2%]');
      setTooltipPosition({ top, left });
    }

    setTooltipVisible(true);
  };

  const hideTooltip = () => setTooltipVisible(false);

  return (
    <>
      <div className={noMobileView}>
        <p className="text-base font-medium text-[#6A6A6A]">{subText}</p>
        <div className="flex relative">
          <h1 className="font-bold text-[18px] md:text-[25px] lg:text-[30px] text-black">
            {title}
          </h1>
          {icon && icon == 'info' && (
            <div className="mx-2.5 flex items-center group">
              <img
                ref={iconRef}
                id="tooltip-target"
                className="cursor-pointer"
                src={icons.iconInfo}
                alt="icon"
                onMouseEnter={showTooltip}
                onMouseLeave={hideTooltip}
              />
              {tooltipVisible && (
                <div
                  ref={tooltipRef}
                  id="tooltip"
                  className="fixed block z-10 w-[50%] lg:w-auto"
                  style={tooltipPosition}
                >
                  <span
                    ref={tooltipPointerRef}
                    id="tooltip-pointer"
                    className={`absolute block w-[50px] h-[30px] bg-[#CDD8E5] ${addClassToolTipPointer}`}
                  ></span>
                  <div className="relative rounded-2xl bg-[#CDD8E5] py-7 px-6 ">
                    {tooltipText}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {/* -----------------------------mobileView----------------------------- */}
      <div className={mobileView}>
        <div className="flex relative">
          <h1
            className={`text-[#000] text-lg not-italic font-semibold leading-[140%]`}
          >
            {mobileTitle}
          </h1>
        </div>
      </div>
    </>
  );
};

export default TitleBox;
