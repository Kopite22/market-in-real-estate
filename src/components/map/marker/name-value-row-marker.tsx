'use client';

import { useState, useEffect } from 'react';
import { UnitCostByDongData } from '@/types/pages/map';

const NameValueRowMarker = ({ data }: { data: UnitCostByDongData }) => {
  const [color, setColor] = useState('gray');
  useEffect(() => {
    getColorOfValue();
  }, []);
  const getColorOfValue = () => {
    if (!data?.avgUnitCost) return;
    const v: number = data?.avgUnitCost;
    /*
      1억 이상 : #006AEB
      5000만원 이상 : #00C1B1
      3-5000만원 : #1AC200
      2-3000만원 : #BAA700
      2000만원 미만 : #898269
    */
    if (v < 2000) setColor('#898269');
    else if (v < 3000) setColor('#BAA700');
    else if (v < 5000) setColor('#1AC200');
    else if (v < 10000) setColor('#00C1B1');
    else setColor('#006AEB');
  };

  return (
    <div
      className="box-border flex items-center rounded-[100px] border-2  bg-white shadow-custom"
      style={{ borderColor: color }}
    >
      <h6 className="py-1.5 pr-1 pl-3.5 text-[#000] text-base not-italic font-semibold leading-[100%]">
        {data?.regionName}
      </h6>
      <span
        className="rounded-[100px] py-1.5 px-2 text-[#FFF] text-base not-italic font-semibold leading-[100%]"
        style={{ backgroundColor: color }}
      >
        {data?.avgUnitCost} 만
      </span>
    </div>
  );
};

export default NameValueRowMarker;
