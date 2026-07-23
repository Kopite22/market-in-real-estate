export interface RealEstateResponse {
  statCode: string;
  statName: string; //  주택 매매가격지수 (종합)
  cycle: string; //  "MM",
  cycleName: string | null; // "매월",
  series: SeriesData[];
}

export interface SeriesData {
  itemCode: string;
  itemName: string;
  unitName: string;
  clsDataNo: string;
  clsDataName: string;
  points: any[];
}

export type RealEstatePriceResponse = RealEstateResponse;
