'use client';

import { useEffect, useState } from 'react';
import ToggleDateOption from '../common/atom/toggle/toggle-date-option';
import {
  getDateAgoYear,
  changeFormatData,
  formatToQuarterDate,
} from '@/lib/fn';
import { useQuery } from '@tanstack/react-query';
import SelectRegionGroup from '../common/atom/region/select-region-group';
import LineChartRecharts from './basic/line-chart-recharts';
import { apiHousePurshaseBurden } from '@/apis/market';
import { Date } from '@/types/pages/date';
import { regionGroupOptionsDo } from '@/const/const';
import { RegionOption } from '@/types/pages/region';

const HousingAffordabilityLineChart = () => {
  const [selectedDateOption, setSelectedDateOption] = useState<number>(1);
  const [selectedRegion, setSelectedRegion] = useState<RegionOption[]>([
    ...regionGroupOptionsDo,
  ]);
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);
  const [brushSelectedRange, setBrushSelectedRange] = useState<
    [number, number] | []
  >([]);

  const {
    data,
    isLoading,
    error,
    // refetch,
  } = useQuery({
    queryKey: ['apiHousePurshaseBurden', startDate, endDate, selectedRegion],
    queryFn: async ({ queryKey }) => {
      const start = queryKey[1] as Date | null;
      const end = queryKey[2] as Date | null;
      const regions = queryKey[3] as RegionOption[];
      const seriesCodes = regions.map((r) => r.value).join(',');

      const res = await apiHousePurshaseBurden.getHousePurshaseBurdenData(
        start,
        end,
        seriesCodes
      );
      return res?.series ? changeFormatData(res.series) : [];
    },
    enabled: true,
  });

  useEffect(() => {
    data && data.length > 0 && setBrushSelectedRange([0, data.length - 1]);
  }, [data]);

  const getData = () => {
    if (selectedDateOption === 2) {
      setStartDate(null);
      setEndDate(null);
    } else {
      const { year, month, currentYear, currentMonth } = getDateAgoYear(10);
      setStartDate(formatToQuarterDate(year, month));
      setEndDate(formatToQuarterDate(currentYear, currentMonth));
    }
  };

  useEffect(() => {
    getData();
  }, [selectedDateOption]);

  const handleSelectedRegion = (v: RegionOption) => {
    if (selectedRegion.includes(v)) {
      const removeSelected = selectedRegion.filter(
        (f: RegionOption) => f !== v
      );
      setSelectedRegion(removeSelected);
    } else {
      const next = [...selectedRegion, v].sort(
        (a, b) => Number(a.value) - Number(b.value)
      );
      setSelectedRegion(next);
    }
  };

  return (
    <div>
      <div className="flex flex-col items-start md:flex-row md:justify-between md:items-center">
        <ToggleDateOption
          selected={selectedDateOption}
          setSelected={setSelectedDateOption}
        />
        <SelectRegionGroup
          optionList={regionGroupOptionsDo}
          selectedRegion={selectedRegion}
          handleSelectedRegion={handleSelectedRegion}
        />
      </div>

      <div className="mt-3.5 xs:mt-9">
        <LineChartRecharts
          data={data}
          brushSelectedRange={brushSelectedRange}
          setBrushSelectedRange={setBrushSelectedRange}
          selectedRegion={selectedRegion}
          // useYBackGround={true}
        />
      </div>
    </div>
  );
};

export default HousingAffordabilityLineChart;
