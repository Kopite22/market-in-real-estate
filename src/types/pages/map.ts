export type ViewMapCode = 'realEstate' | 'dong' | 'gu';

export interface RealEstateAllResponse {
  buildingInfos: RealEstateData[];
}

export type RealEstateData = {
  regionCode: string;
  pnu: string;
  name?: string | null;
  address: string | null;
  unitCost?: number | undefined;
  buildYear?: number | null;
  latitude: number | null;
  longitude: number | null;
  ranking?: string | null;
};

export interface UnitCostByGuResponse {
  sigunguUnitCosts: UnitCostByGuData[];
}

export type UnitCostByGuData = {
  regionCode: string;
  regionName: string;
  avgUnitCost: number | null;
};

export interface UnitCostByDongResponse {
  dongUnitCosts: UnitCostByDongData[];
}

export type UnitCostByDongData = {
  regionCode: string;
  regionName: string;
  avgUnitCost: number | null;
  address?: string;
  latitude?: number | null;
  longitude?: number | null;
};

// -----------------------------[Search]------------------------

export interface RealEstateSearchResponse {
  aptSearches: RealEstateSearchData[];
}

export type RealEstateSearchData = {
  name: string;
  address: string;
  pnu: string;
  lat?: number | null;
  latitude?: number | null;
  longitude?: number | null;
};

// -----------------------------[Real-Estate]------------------------

export interface ExclusiveAreaListOfRealEstateResponse {
  privateAreas: string[];
}

export interface RealEstateTradeListResponse {
  aptTrades: [];
  building: any;
}
