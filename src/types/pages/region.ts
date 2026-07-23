export type RegionCode =
  | '50001' // 종합(전국)
  | '50002' // 수도권
  | '50003' // 지방권
  | 'all' // 종합(전국)
  | 'seoul'
  | 'gyeonggi';

export type SeriesCodes =
  | '10001' // 전국
  | '10003' // 서울
  | '10009' // 경기
  | 'all'
  | 'seoul'
  | 'gyeonggi';

export type RegionOption = {
  label: string;
  value: RegionCode | SeriesCodes;
  dataKey: string;
  color: string;
  icon: string;
};
