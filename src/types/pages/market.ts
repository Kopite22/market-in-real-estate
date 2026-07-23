export interface MarketResponse {
  domain?: string;
  statCode: string;
  statName?: string; //  주요지표(연간지표)
  cycle: string; //  "MM",
  cycleName?: string | null; // "매월",
  series: SeriesData[];
  seriesMeta?: SeriesMeta[];
}

export interface SeriesMeta {
  domain: string;
  statCode: string;
  seriesCode: string;
  seriesKey: string;
  label: string;
  color: string;
  defaultSelected: boolean;
  order: number;
  active: boolean;
  extra?: {
    regionCode?: string;
  };
}

export interface SeriesData {
  itemCode: string;
  itemName: string;
  unitName: string;
  clsDataNo?: string | null;
  clsDataName?: string | null;
  points: Point[];
}

export interface Point {
  time: string;
  value: number;
}

export type UnsoldResponse = MarketResponse;
export type HousePurshaseBurdenResponse = MarketResponse;
