'use client';

import { useEffect, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceArea,
  Brush,
  ComposedChart,
  TooltipContentProps,
} from 'recharts';
import RechartsTooltipContent from './recharts-tooltip-content';
import { RegionOption } from '@/types/pages/region';
import { DateCode } from '@/types/pages/date';
import { YBackgroundRangeItem } from '@/types/pages/chart';
import {
  formatToDotDate,
  formatDateYYMMDD,
  formatCurrencyKRW,
  // calcAutoYBackgroundRange,
} from '@/lib/fn';

const LineChartRecharts = ({
  data,
  yMinMax = ['auto', 'auto'],
  color = '#006AEB',
  dataKeyX = 'time',
  dataKeyY = 'value',
  labelX = '',
  labelY = {
    title: '',
    unitSize: 0,
    splitUnitSize: 0,
    unitSizeText: '',
  },
  labelTootip = {
    title: '',
    value: '',
    unitSize: 0,
    splitUnitSize: 0,
    unitSizeText: '',
  },
  useBrush = true,
  brushSelectedRange = [0, 10],
  setBrushSelectedRange,
  selectedRegion,
  yBackGroundColorRange = [],
  cssChart = 'w-full h-[400px] mb-4',
  cssLineChartMargin = {
    top: 10,
    right: 10, // brush 옆에 글씨 잘리면 여기서 조절
    bottom: 0,
    left: 15,
  },
}: {
  data: any;
  yMinMax?: number[] | string[];
  color?: string;
  dataKeyX?: string;
  dataKeyY?: string;
  labelX?: DateCode | '';
  labelY?: {
    title?: string;
    unitSize?: number;
    splitUnitSize?: number;
    unitSizeText?: string;
  };
  labelTootip?: {
    title?: string | DateCode;
    value?: string | string[];
    unitSize?: number;
    splitUnitSize?: number;
    unitSizeText?: string;
  };
  useBrush?: boolean;
  brushSelectedRange?: [number, number] | [];
  setBrushSelectedRange?: [number | number] | any;
  yBackGroundColorRange?: YBackgroundRangeItem[] | [];
  cssChart?: string;
  cssLineChartMargin?: any;
  selectedRegion?: RegionOption[];
}) => {
  const [mergedYBackGroundColorRange, setMergedYBackGroundColorRange] =
    useState<YBackgroundRangeItem[] | []>([]);
  // const [useChartDot, setUseChartDot] = useState<boolean>(false);

  useEffect(() => {
    if (yBackGroundColorRange.length < 1 || !data || data.length === 0) return;
    // Y값의 범위(min, max)를 자동으로 계산해서 색범위를 나눈다
    // const resultData = calcAutoYBackgroundRange(
    //   data,
    //   dataKeyY as string,
    //   yBackGroundColorRange,
    //   6
    // );
    setMergedYBackGroundColorRange(yBackGroundColorRange);
  }, [data]);

  // Brush 변경 핸들러
  const handleBrushChange = (
    brushData: { startIndex?: number; endIndex?: number } | null
  ) => {
    if (
      !data ||
      !brushData ||
      !(typeof brushData.startIndex === 'number') ||
      !(typeof brushData.endIndex === 'number')
    )
      return;

    // brush 역전 방지
    const start = Math.max(0, brushData.startIndex);
    const end = Math.min(data.length - 1, brushData.endIndex);
    if (end <= start) return;

    // setUseChartDot(end - start <= 50);
    setBrushSelectedRange([start, end]);
  };

  return (
    <div
      className={`select-none font-medium ${cssChart}`}
      onMouseDown={(e) => e.preventDefault()}
      onMouseMove={(e) => e.preventDefault()}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={cssLineChartMargin}>
          {/* X축 격자선 (범주별) */}
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e5e7eb"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey={dataKeyX}
            tickFormatter={(value: number): any => {
              if (labelX === 'M') return formatToDotDate(value);
              else if (labelX === 'D') return formatDateYYMMDD(value);
              return value;
            }}
            stroke="#6b7280"
            tick={{ fill: '#6b7280', fontSize: 10 }}
            tickLine={{ stroke: '#6b7280' }}
            interval="preserveStartEnd" // tick 값 표기
          />
          <YAxis
            width={35}
            domain={[...yMinMax]}
            tickFormatter={(value: number): any => {
              return formatCurrencyKRW(
                value,
                labelTootip?.unitSize,
                labelTootip?.splitUnitSize,
                labelTootip?.unitSizeText
              );
            }}
            stroke="#6b7280"
            tick={{ fill: '#6b7280', fontSize: 10 }}
            tickLine={{ stroke: '#6b7280' }}
            label={({ viewBox }: any) => {
              const { x, y, width } = viewBox;
              if (!labelY?.title) return;
              return (
                <text
                  x={x + width / 2} // Y축 가로 중앙
                  y={y - 20} // 위로 띄우기
                  fill="#C4C4C4"
                  fontSize="13px"
                  // textAnchor="middle"
                >
                  ({labelY.title})
                </text>
              );
            }}
          />

          {/* Y축 범주 별 배경 색 */}
          {mergedYBackGroundColorRange.length > 0 &&
            mergedYBackGroundColorRange.map((r, i) => {
              return (
                <ReferenceArea
                  key={'ChartReferenceArea' + i}
                  y1={r?.y1}
                  y2={r?.y2}
                  fill={r?.fill}
                  fillOpacity={r?.fillOpacity}
                  ifOverflow="visible"
                />
              );
            })}

          {selectedRegion ? (
            selectedRegion.map((v, i) => {
              return (
                <Line
                  key={'selectedRegion' + i}
                  name={v.label}
                  type="monotone" // 차트 선을 나타내는 type
                  dataKey={v.dataKey}
                  stroke={v.color}
                  strokeWidth={2} // 선의 두께
                  dot={false}
                  activeDot={{ r: 5, fill: v.color }}
                />
              );
            })
          ) : (
            <Line
              type="monotone" // 차트 선을 나타내는 type
              dataKey={dataKeyY}
              stroke={color}
              strokeWidth={2} // 선의 두께
              dot={false}
              activeDot={{ r: 5, fill: color }}
              // dot={useChartDot ? { fill: color, r: 1 } : false}
              // fill="url(#colorValue)"    // dot의 채우기 색상
            />
          )}

          {/* 마우스 오버 시 나타나는 tooltip */}
          <Tooltip
            content={<RechartsTooltipContent labelTootip={labelTootip} />}
            isAnimationActive={false}
            // 마우스 오버 시 나타나는 세로 격자 선
            cursor={{
              stroke: '#6A6A6A',
              strokeWidth: 2,
              strokeDasharray: '5 5',
            }}
          />
          {useBrush && data && brushSelectedRange.length == 2 && (
            <>
              <Brush
                dataKey={dataKeyX}
                tickFormatter={(value: number): any => {
                  if (labelX === 'M') return formatToDotDate(value);
                  return value;
                }}
                startIndex={brushSelectedRange[0] ?? 0}
                endIndex={brushSelectedRange[1] ?? data.length - 1}
                className="text-[10px]"
                height={30}
                stroke="#3b82f6" // 전체적 색
                fill="#dbeafe" // 미선택 범주 바탕색
                onChange={handleBrushChange}
                travellerWidth={6} // 드래그 핸들 너비
                // fillOpacity={0.3}
              />
            </>
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartRecharts;
