'use client';

import { useEffect, useState } from 'react';
import InfoGraphUpDown from '../common/component-layout/info/chart/info-graph-up-down';
import SelectRegionGroup from '../common/atom/region/select-region-group';
import LineChartRecharts from './basic/line-chart-recharts';
import { regionGroupOptionsIsCapital } from '@/const/const';
import { RegionOption } from '@/types/pages/region';
import LineDivider from '@/components/common/atom/line/line-divider';
import { mobileView } from '@/lib/utils';
import { changeFormatData } from '@/lib/fn';
import { useQuery } from '@tanstack/react-query';
import { apiRealEstatePrice } from '@/apis/realestate';
import { Date } from '@/types/pages/date';

const RealEstateRansactionsLineChart = () => {
  const [selectedRegion, setSelectedRegion] = useState<RegionOption[]>([
    ...regionGroupOptionsIsCapital,
  ]);
  const [startDate, setStartDate] = useState<Date | null>(0);
  const [endDate, setEndDate] = useState<Date | null>(0);
  const [brushSelectedRange, setBrushSelectedRange] = useState<
    [number, number] | []
  >([]);

  const {
    data,
    isLoading,
    error,
    // refetch,
  } = useQuery({
    queryKey: ['apiRealEstatePrice', startDate, endDate],
    queryFn: async ({ queryKey }) => {
      const res = await apiRealEstatePrice.getRealEstatePriceData(
        queryKey[1],
        queryKey[2]
      );
      return res?.series ? changeFormatData(res.series) : [];
    },
    enabled: startDate != null && endDate != null,
  });

  useEffect(() => {
    data && setBrushSelectedRange([0, data.length - 1]);
  }, [data]);

  const handleSelectedRegion = (v: RegionOption) => {
    if (selectedRegion.includes(v)) {
      const removeSelected = selectedRegion.filter(
        (f: RegionOption) => f !== v
      );
      setSelectedRegion(removeSelected);
    } else setSelectedRegion([...selectedRegion, v]);
  };

  return (
    <div>
      <div className="md:flex md:justify-between md:items-center">
        <InfoGraphUpDown />
        <LineDivider
          css={`
            ${mobileView} h-[1px] my-3.5
          `}
        />
        <SelectRegionGroup
          selectedRegion={selectedRegion}
          handleSelectedRegion={handleSelectedRegion}
        />
      </div>

      <div className="mt-3.5 xs:mt-9">
        <LineChartRecharts
          data={data}
          yMinMax={[50, 120]}
          labelX={'M'}
          labelTootip={{
            title: 'M',
            value: [
              regionGroupOptionsIsCapital[0].label,
              regionGroupOptionsIsCapital[1].label,
              regionGroupOptionsIsCapital[2].label,
            ],
          }}
          brushSelectedRange={brushSelectedRange}
          setBrushSelectedRange={setBrushSelectedRange}
          selectedRegion={selectedRegion}
          yBackGroundColorRange={[
            { y1: 50, y2: 60, fill: '#00AFB5', fillOpacity: 0.15 },
            { y1: 60, y2: 70, fill: '#00AFB5', fillOpacity: 0.1 },
            { y1: 70, y2: 80, fill: '#00AFB5', fillOpacity: 0.05 },
            { y1: 80, y2: 90, fill: '#F60035', fillOpacity: 0.05 },
            { y1: 90, y2: 100, fill: '#F60035', fillOpacity: 0.1 },
            { y1: 100, y2: 140, fill: '#F60035', fillOpacity: 0.15 },
          ]}
        />
      </div>
    </div>
  );
};

export default RealEstateRansactionsLineChart;
