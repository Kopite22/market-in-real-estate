export interface EconomicResponse {
  statCode: string;
  statName: string; //  주요지표(연간지표)
  itemCode: string;
  itemName: string; // 국내총생산(명목, 원화표시)
  cycle: string; //  "A",
  unitName: string | null; // "십억원",
  series: any[]; // [{data}, {data}, {data}, ...]
}

export type GdpResponse = EconomicResponse;
export type EsiResponse = EconomicResponse;
