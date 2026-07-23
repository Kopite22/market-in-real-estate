'use client';

import { icons } from '@/assets/icons';
import { RealEstateData } from '@/types/pages/map';

const RealEstateMarker = ({ data }: { data: RealEstateData }) => {
  return (
    <div
      style={{
        position: 'relative',
        width: 84,
        height: 68,
        overflow: 'visible',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundImage: `url("${icons.mapMarkerBg}")`,
        // backgroundImage: `url("${buildYear ? icons.mapMarkerBg : icons.mapMarkerBgBlue}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {data?.ranking == '1' && (
        <img
          className="max-w-[150%]"
          style={{
            position: 'absolute',
            top: -68,
            left: 15,
          }}
          src={icons.crownGold}
        />
      )}
      {data?.ranking == '2' && (
        <img
          className="max-w-[150%]"
          style={{
            position: 'absolute',
            width: '110%',
            top: -55,
            left: 23,
          }}
          src={icons.crownSilver}
        />
      )}

      {data?.buildYear ? (
        <>
          <div className="w-4/5 mt-3 text-[#000] text-center text-sm not-italic font-medium leading-[100%]">
            {data?.buildYear}년
          </div>
          <div className="inline-flex h-9 min-w-[5.19rem] py-2  px-1  justify-center items-center gap-[0.63rem] text-[#FFF] text-center text-xl not-italic font-semibold leading-[100%] rounded-md bg-[#006AEB]">
            {data?.unitCost}
          </div>
        </>
      ) : (
        <>
          <div className="w-4/5 mt-3  text-center text-sm not-italic font-medium leading-[100%]"></div>
          <div className="inline-flex h-9 min-w-[5.19rem] pb-4 px-1 justify-center items-center gap-[0.63rem] text-[#000] text-center text-xl not-italic font-semibold leading-[100%] rounded-md">
            {data?.unitCost}
          </div>
        </>
      )}
    </div>
  );
};

export default RealEstateMarker;
