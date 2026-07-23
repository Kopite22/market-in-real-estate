import { apiClient } from './index';
import { Date } from '@/types/pages/date';
import { RealEstatePriceResponse } from '@/types/pages/realestate';

export const apiRealEstatePrice = {
  getRealEstatePriceData: (
    startDate: Date | null,
    endDate: Date | null
  ): Promise<RealEstatePriceResponse> => {
    return apiClient
      .get<RealEstatePriceResponse>(
        `/api/v1/market/price-index/chart?startDate=${startDate}&endDate=${endDate}`
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};
