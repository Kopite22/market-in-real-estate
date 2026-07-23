import { icons } from '@/assets/icons';
import { RegionOption } from '@/types/pages/region';

// =========================================[COMMON]===========================================/
export const regionGroupOptionsIsCapital: RegionOption[] = [
  {
    label: '종합',
    value: '50001',
    dataKey: '50001',
    color: '#006AEB',
    icon: icons.circleBlue,
  },
  {
    label: '수도권',
    value: '50002',
    dataKey: '50002',
    color: '#00E1AC',
    icon: icons.circleGreen,
  },
  {
    label: '지방권',
    value: '50003',
    dataKey: '50003',
    color: '#C964FF',
    icon: icons.circleViolet,
  },
];
export const regionGroupOptionsDo: RegionOption[] = [
  {
    label: '전국',
    value: '10001',
    dataKey: '10001',
    color: '#006AEB',
    icon: icons.circleBlue,
  },
  {
    label: '서울',
    value: '10003',
    dataKey: '10003',
    color: '#00E1AC',
    icon: icons.circleGreen,
  },
  {
    label: '경기',
    value: '10009',
    dataKey: '10009',
    color: '#C964FF',
    icon: icons.circleViolet,
  },
];

// =========================================[MAP]===========================================/
export const mapViewChageLevel = {
  viewRealEstateData: 4,
  viewRealEstateCount: 5,
  viewDongData: 6,
  viewGuData: 8,
};
