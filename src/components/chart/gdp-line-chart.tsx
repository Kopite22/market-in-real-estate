'use client';

import { useState, useEffect } from 'react';
import LineChartRecharts from './basic/line-chart-recharts';
import OptionSingle from '../common/atom/option/option-single';
import ToggleDateOption from '../common/atom/toggle/toggle-date-option';
import { getDateAgoYear } from '@/lib/fn';
import { useQuery } from '@tanstack/react-query';
import { apiGdp } from '@/apis/economic';
import { Date } from '@/types/pages/date';

const GdpLineChart = () => {
  const [selectedDateOption, setSelectedDateOption] = useState<number>(1);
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
    queryKey: ['apiGdp', startDate, endDate],
    queryFn: async ({ queryKey }) => {
      const res = await apiGdp.getGdpData(queryKey[1], queryKey[2]);
      return res ?? [];
    },
    enabled: startDate != null && endDate != null,
  });

  useEffect(() => {
    data?.series && setBrushSelectedRange([0, data?.series?.length - 1]);
  }, [data]);

  useEffect(() => {
    getData();
  }, [selectedDateOption]);

  const getData = () => {
    if (selectedDateOption === 2) {
      setStartDate(0);
      setEndDate(0);
    } else {
      const { year, currentYear } = getDateAgoYear(10);
      setStartDate(year);
      setEndDate(currentYear);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <ToggleDateOption
          selected={selectedDateOption}
          setSelected={setSelectedDateOption}
        />
        <OptionSingle label="실질GDP" />
      </div>

      <div className="mt-3.5 xs:mt-9">
        <LineChartRecharts
          data={data?.series}
          labelY={{
            title: data?.unitName ?? '',
            unitSize: 1000000000,
            splitUnitSize: 1000000000,
          }}
          labelTootip={{
            title: '년',
            value: 'GDP',
            unitSize: 1000000000,
            splitUnitSize: 1000000000,
          }}
          cssLineChartMargin={{
            top: 30,
            right: 10,
            bottom: 0,
            left: 25,
          }}
          brushSelectedRange={brushSelectedRange}
          setBrushSelectedRange={setBrushSelectedRange}
        />
      </div>
    </div>
  );
};

export default GdpLineChart;
