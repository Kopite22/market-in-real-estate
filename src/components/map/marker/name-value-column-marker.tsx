'use client';

import { useState, useEffect } from 'react';
import { UnitCostByGuData } from '@/types/pages/map';

const NameValueColumnMarker = ({ data }: { data: UnitCostByGuData }) => {
  const [color, setColor] = useState('gray');
  useEffect(() => {
    getColorOfValue();
  }, []);
  const getColorOfValue = () => {
    const v = data?.avgUnitCost ?? 0;
    /*
      <구간 - 평단가>
      1억 이상   : #006AEB
      5000만원 이상 : #00C1B1
      3000~5000만원 : #1AC200
      2000-3000만원 : #BAA700
    */
    if (v < 2000) setColor('gray');
    else if (2000 <= v && v < 3000) setColor('#BAA700');
    else if (v < 5000) setColor('#1AC200');
    else if (v < 10000) setColor('#00C1B1');
    else setColor('#006AEB');
  };

  return (
    <div
      className="rounded-[15px]  border-2 box-border"
      style={{ borderColor: color, backgroundColor: color }}
    >
      <h6
        className="bg-white  rounded-t-[13px] py-1  px-1.5 w-full text-center text-base not-italic font-semibold leading-[100%]"
        style={{ color }}
      >
        {data?.regionName}
      </h6>
      <span className="block w-full py-1 px-1.5 text-[#FFF] text-center text-[1.06rem] leading-6 not-italic font-semibold leading-[100%]">
        {data?.avgUnitCost} 만
      </span>
    </div>
  );
};

export default NameValueColumnMarker;
