import { apiClient } from './index';
import {
  RealEstateAllResponse,
  RealEstateSearchResponse,
  UnitCostByGuResponse,
  UnitCostByDongResponse,
  ExclusiveAreaListOfRealEstateResponse,
  RealEstateTradeListResponse,
} from '@/types/pages/map';
import { InputValue } from '@/types/pages/input';

export const apiRealEstateAll = {
  getRealEstateAllData: (): Promise<RealEstateAllResponse> => {
    return apiClient
      .post<RealEstateAllResponse>(`/api/building/all`)
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

export const apiUnitCostByGu = {
  getUnitCostByGuData: (): Promise<UnitCostByGuResponse> => {
    return apiClient
      .get<UnitCostByGuResponse>(`/api/building/unit-cost/sigungu`)
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

export const apiUnitCostByDong = {
  getUnitCostByDongData: (
    sigunguCode: any
  ): Promise<UnitCostByDongResponse> => {
    return apiClient
      .get<UnitCostByDongResponse>(
        `/api/building/unit-cost/dong?sigunguCode=${sigunguCode}`
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

// -----------------------------[Search]------------------------

export const apiRealEstateSearch = {
  getRealEstateSearchData: (
    keyword: InputValue
  ): Promise<RealEstateSearchResponse> => {
    return apiClient
      .post<RealEstateSearchResponse>(`/api/building/search`, {
        keyword: keyword,
      })
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

// -----------------------------[Real-Estate]------------------------

export const apiExclusiveAreaListOfRealEstate = {
  getExclusiveAreaListOfRealEstate: (
    pnu: string
  ): Promise<ExclusiveAreaListOfRealEstateResponse> => {
    return apiClient
      .post<ExclusiveAreaListOfRealEstateResponse>(
        `/api/building/trade/private-areas`,
        {
          pnu,
        }
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

export const apiRealEstateTradeList = {
  getRealEstateTradeList: (
    pnu: string,
    privateArea: string
  ): Promise<RealEstateTradeListResponse> => {
    return apiClient
      .post<RealEstateTradeListResponse>(`/api/building/trade`, {
        pnu,
        privateArea,
      })
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};
