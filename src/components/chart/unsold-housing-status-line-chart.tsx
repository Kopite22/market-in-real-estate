'use client';

import { useState, useEffect } from 'react';
import LineChartRecharts from './basic/line-chart-recharts';
import ToggleDateOption from '../common/atom/toggle/toggle-date-option';
import { getDateAgoYear, padMonth } from '@/lib/fn';
import { useQuery } from '@tanstack/react-query';
import { apiUnsold } from '@/apis/market';
import { Date } from '@/types/pages/date';

const UnsoldHousingStatusLineChart = () => {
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
    queryKey: ['apiUnsold', startDate, endDate],
    queryFn: async ({ queryKey }) => {
      const res = await apiUnsold.getUnsoldData(queryKey[1], queryKey[2]);
      return res ?? [];
    },
    enabled: startDate != null && endDate != null,
  });

  useEffect(() => {
    data?.series &&
      data.series[0]?.points &&
      setBrushSelectedRange([0, data.series[0].points?.length - 1]);
  }, [data]);

  useEffect(() => {
    getData();
  }, [selectedDateOption]);

  const getData = () => {
    if (selectedDateOption === 2) {
      setStartDate(0);
      setEndDate(0);
    } else {
      const { year, month, currentYear, currentMonth } = getDateAgoYear(10);
      const _month = padMonth(month);
      const _currentMonth = padMonth(currentMonth);

      setStartDate(String(year) + _month);
      setEndDate(String(currentYear) + _currentMonth);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center">
        <ToggleDateOption
          selected={selectedDateOption}
          setSelected={setSelectedDateOption}
        />
      </div>
      <div className="mt-9">
        <LineChartRecharts
          data={data?.series[0]?.points}
          labelX={'M'}
          labelY={{
            title: data?.series[0]?.unitName ?? '',
          }}
          labelTootip={{
            title: 'M',
            value: '미분양 주택현황',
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

export default UnsoldHousingStatusLineChart;
