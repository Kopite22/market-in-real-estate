import { apiClient } from './index';
import { Date } from '@/types/pages/date';
import {
  UnsoldResponse,
  HousePurshaseBurdenResponse,
} from '@/types/pages/market';

export const apiUnsold = {
  getUnsoldData: (
    startDate: Date | null,
    endDate: Date | null
  ): Promise<UnsoldResponse> => {
    return apiClient
      .get<UnsoldResponse>(
        `/api/v1/market/unsold/chart?startDate=${startDate}&endDate=${endDate}`
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

export const apiHousePurshaseBurden = {
  getHousePurshaseBurdenData: (
    start: Date | null,
    end: Date | null,
    // periodPreset: string | null = null,
    seriesCodes: string | null = null,
    includeMeta: boolean = true
  ): Promise<HousePurshaseBurdenResponse> => {
    const params = new URLSearchParams();
    if (start) params.append('start', String(start));
    if (end) params.append('end', String(end));
    // if (periodPreset) params.append('periodPreset', periodPreset);
    if (seriesCodes) params.append('seriesCodes', seriesCodes);
    params.append('includeMeta', String(includeMeta));

    return apiClient
      .get<HousePurshaseBurdenResponse>(
        `/api/v1/market/house-purchase-burden?${params.toString()}`
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};
