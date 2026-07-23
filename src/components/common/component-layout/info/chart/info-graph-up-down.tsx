import { icons } from '@/assets/icons';
import { noMobileView, mobileView } from '@/lib/utils';

const InfoGraphUpDown = () => {
  return (
    <>
      <div className={`${noMobileView} xs:flex`}>
        <div className="flex items-center gap-1 mr-2.5 py-2.5 px-4 rounded-[100px] border border-[#F60035] bg-[rgba(246,0,53,0.07)]">
          <img src={icons.arrowUp} alt="icon arrow up" />
          <p className="text-[#F60035] font-medium text-[12px] xl:text-base whitespace-nowrap">
            지수가 상승하면, 매매 가격이 비싸다는 뜻
          </p>
        </div>
        <div className="flex items-center gap-1 mr-2.5 py-2.5 px-4 rounded-[100px] border border-[#00AFB5] bg-[#00EEF612]">
          <img src={icons.arrowDown} alt="icon arrow down" />
          <p className="text-[#00AFB5] font-medium text-[12px] xl:text-base whitespace-nowrap">
            지수가 하락하면, 매매 가격이 싸다는 뜻
          </p>
        </div>
      </div>

      {/* -----------------------------mobileView----------------------------- */}
      <div className={`${mobileView} flex flex-col items-start gap-2 mt-2.5`}>
        <div className="flex items-center gap-1 rounded-[100px] border border-[#F60035] bg-[rgba(246,0,53,0.07)] p-2">
          <img src={icons.arrowUp} alt="icon arrow up" className="w-[10px]" />

          <p
            className={`text-[#F60035] font-medium leading-tight text-[0.81rem] whitespace-nowrap`}
          >
            지수 상승 : 매매 가격이 비쌈
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-[100px] border border-[#00AFB5] bg-[#00EEF612] p-2">
          <img
            src={icons.arrowDown}
            alt="icon arrow down"
            className="w-[10px]"
          />

          <p
            className={`text-[#00AFB5] font-medium leading-tight text-[0.81rem] whitespace-nowrap`}
          >
            지수 하락 : 매매 가격이 저렴함
          </p>
        </div>
        {/* <LineDivider css="h-[1px] my-3.5" /> */}
      </div>
    </>
  );
};

export default InfoGraphUpDown;
