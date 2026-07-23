'use client';

import LineDividerSmall from '@/components/common/atom/line/line-divider-small';
import RealEstatePricesLineChart from '@/components/chart/real-estate/real-estate-prices-line-chart';
import { icons } from '@/assets/icons';
import { noMobileView, mobileView } from '@/lib/utils';
import { RealEstateData } from '@/types/pages/map';

type Props = {
  data: RealEstateData;
  onClose?: () => void;
};
const RealEstateDetailPopup = ({ data, onClose }: Props) => {
  return (
    <div
      className="left-1/2 -translate-x-1/2 w-[90%] xs:left-10 xs:-translate-x-0 max-w-[526px] h-[80%] max-h-[75vh] overflow-auto"
      style={{
        position: 'absolute',
        top: 20,
        zIndex: 10,
        padding: '20px 20px 35px 35px',
        background: 'rgba(255,255,255,0.9)',
        borderRadius: 20,
        backgroundColor: '#FFF',
        boxShadow: '0 0 10px 0 rgba(0, 0, 0, 0.25)',
      }}
    >
      <div className="flex justify-between items-start">
        <div className="mt-6 ml-3">
          <p className="mb-3 text-[#6A6A6A] text-base not-italic font-medium leading-[100%]">
            최근 거래와 가격 변화를 한눈에
          </p>
          {data?.name && (
            <h2 className="mb-5 text-[#000] not-italic font-semibold leading-[100%] text-2xl 2lxs:text-3xl">
              {data.name}
            </h2>
          )}
          {data?.address && (
            <div className="mb-5 border border-[#E2E2E2] rounded-[100px] text-black/[0.6] not-italic font-medium leading-[100%] text-sm xs:text-base py-2 px-3.5 xs:py-3 xs:px-5">
              {data.address}
            </div>
          )}
        </div>
        <img className="t-0" onClick={onClose} src={icons.iconX} alt="close" />
      </div>
      <LineDividerSmall
        css={`
          ${noMobileView} mr-[15px] mb-[25px]
        `}
      />
      <LineDividerSmall
        css={`
          ${mobileView} h-[2px] mb-5 mr-[15px] mb-[25px]
        `}
      />
      <RealEstatePricesLineChart realEstateId={data?.pnu ?? ''} />
    </div>
  );
};

export default RealEstateDetailPopup;
