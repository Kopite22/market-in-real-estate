'use client';

import { useState, useEffect } from 'react';
import LineChartRecharts from './basic/line-chart-recharts';
import OptionSingle from '../common/atom/option/option-single';
import ToggleDateOption from '../common/atom/toggle/toggle-date-option';
import { useQuery } from '@tanstack/react-query';
import { apiEsi } from '@/apis/economic';
import { Date } from '@/types/pages/date';
import { getDateAgoYear } from '@/lib/fn';

const EsiLineChart = () => {
  const [selectedDateOption, setSelectedDateOption] = useState<number>(1);
  const [startDate, setStartDate] = useState<{
    year: Date | null;
    month: Date | null;
  }>({
    year: null,
    month: null,
  });
  const [endDate, setEndDate] = useState<{
    year: Date | null;
    month: Date | null;
  }>({
    year: null,
    month: null,
  });
  const [brushSelectedRange, setBrushSelectedRange] = useState<
    [number, number] | []
  >([]);

  const {
    data,
    isLoading,
    error,
    // refetch,
  } = useQuery({
    queryKey: [
      'apiEsi',
      startDate.year,
      startDate.month,
      endDate.year,
      endDate.month,
    ],
    queryFn: async ({ queryKey }) => {
      const res = await apiEsi.getEsiData(
        queryKey[1],
        queryKey[2],
        queryKey[3],
        queryKey[4]
      );
      return res ?? [];
    },
    enabled:
      startDate.year != null &&
      startDate.month != null &&
      endDate.year != null &&
      endDate.month != null,
  });

  useEffect(() => {
    data?.series && setBrushSelectedRange([0, data.series.length - 1]);
  }, [data]);

  useEffect(() => {
    getData();
  }, [selectedDateOption]);

  const getData = () => {
    if (selectedDateOption === 2) {
      setStartDate({ year: 0, month: 0 });
      setEndDate({ year: 0, month: 0 });
    } else {
      const { year, month, currentYear, currentMonth } = getDateAgoYear(10);
      setStartDate({ year, month });
      setEndDate({ year: currentYear, month: currentMonth });
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <ToggleDateOption
          selected={selectedDateOption}
          setSelected={setSelectedDateOption}
        />
        <OptionSingle label="경제심리지수" />
      </div>
      <div className="mt-9">
        <LineChartRecharts
          data={data?.series}
          labelX={'M'}
          labelTootip={{ title: 'M', value: '경제심리지수' }}
          brushSelectedRange={brushSelectedRange}
          setBrushSelectedRange={setBrushSelectedRange}
        />
      </div>
    </div>
  );
};

export default EsiLineChart;
