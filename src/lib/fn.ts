import { SeriesData } from '@/types/pages/realestate';
// import { YBackgroundRangeItem } from '@/types/pages/chart';

// ===========================[Date]=================================
export const getDateAgoYear = (agoYear: number) => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // 월이 0부터 시작하므로 +1
  const prevYear = currentYear - agoYear;
  const prevMonth = currentMonth;

  return { year: prevYear, month: prevMonth, currentYear, currentMonth };
};

export const padMonth = (month: number | string) => {
  return String(month).padStart(2, '0');
};

export const getMonthToQuarter = (month: number | string) => {
  const m = Number(month);
  if (m >= 1 && m <= 3) return 'Q1';
  if (m >= 4 && m <= 6) return 'Q2';
  if (m >= 7 && m <= 9) return 'Q3';
  if (m >= 10 && m <= 12) return 'Q4';
  return '';
};

export const formatToQuarterDate = (year: number | string, month: number | string) => {
  return `${year}${getMonthToQuarter(month)}`;
};

export const formatToDotDate = (yyyymm: string | number) => {
  if (!yyyymm) return '';

  const str = String(yyyymm);
  if (str.length !== 6) return '-';

  const year = str.slice(0, 4);
  const month = str.slice(4, 6);

  return `${year}.${month}`;
};

export const formatDateYYMMDD = (yyyymmdd: string | number): string => {
  if (!yyyymmdd) return '';
  const str = String(yyyymmdd);
  if (str.length !== 8) return str;

  if (!/^\d{8}$/.test(str)) return '';

  const yy = str.slice(2, 4);
  const mm = str.slice(4, 6);
  const dd = str.slice(6, 8);

  return `${yy}.${mm}.${dd}`;
};

export const formatToKoreanDate = (yyyymm: string | number) => {
  if (!yyyymm) return '';

  const str = String(yyyymm);
  if (str.length !== 6) return '-';

  const year = str.slice(0, 4);
  const month = str.slice(4, 6);

  return `${year}년 ${month}월`;
};

// ============================[금액]=================================
export const formatCurrencyKRW = (
  value: number,
  unitSize: number = 1,
  splitUnitSize = 1,
  unitSizeText = ''
) => {
  if (!value || typeof value != 'number' || isNaN(value)) return value;
  if (!unitSize || typeof unitSize != 'number' || isNaN(unitSize)) return value;

  const actualValue = value * unitSize;
  const trimmedValue = actualValue / splitUnitSize;
  return `${trimmedValue.toLocaleString('ko-KR')} ${unitSizeText}`;
};

// ===========================[Data Formmat]=================================

export const changeFormatData = (resData: any[]) => {
  const map: any = {};

  resData.forEach(({ clsDataNo, itemCode, points }) => {
    const key = clsDataNo || itemCode;
    points.forEach(({ time, value }: { time: string; value: number }) => {
      if (!map[time]) {
        map[time] = { time };
      }
      map[time][String(key)] = value;
    });
  });

  return Object.values(map);
};

// ===========================[For Chart]=================================

// Y값의 범위(min, max)를 자동으로 계산해서 색범위를 나눈다
// export const calcAutoYBackgroundRange = (
//   data: any[],
//   dataKeyY: string,
//   yBackGroundColorRange: YBackgroundRangeItem[],
//   segmentCount: number = 6
// ): YBackgroundRangeItem[] => {
//   if (!data || data.length === 0) return [];

//   const yValues = data
//     .map((d: any) => Number(d?.[dataKeyY]))
//     .filter((v: number) => !Number.isNaN(v));

//   if (yValues.length === 0) return [];

//   const minY = Math.min(...yValues);
//   const maxY = Math.max(...yValues);

//   if (maxY <= minY) return [];

//   const step = (maxY - minY) / segmentCount;

//   return Array.from({ length: segmentCount }).map((_, idx) => {
//     const start = minY + step * idx;
//     const end = idx === segmentCount - 1 ? maxY : minY + step * (idx + 1);

//     return {
//       y1: start,
//       y2: end,
//       ...yBackGroundColorRange[idx],
//     };
//   });
// };
