import { apiClient } from './index';
import { Date } from '@/types/pages/date';
import { GdpResponse, EsiResponse } from '@/types/pages/economic';

export const apiGdp = {
  getGdpData: (
    startDate: Date | null,
    endDate: Date | null
  ): Promise<GdpResponse> => {
    return apiClient
      .get<GdpResponse>(
        `/api/v1/economic/gdp/chart?startDate=${startDate}&endDate=${endDate}`
      )
      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};

export const apiEsi = {
  getEsiData: (
    startYear: Date | null,
    startMonth: Date | null,
    endYear: Date | null,
    endMonth: Date | null
  ): Promise<EsiResponse> => {
    return apiClient
      .get<EsiResponse>(
        `/api/v1/economic/sentiment/chart?startYear=${startYear}&startMonth=${startMonth}&endYear=${endYear}&endMonth=${endMonth}`
      )

      .then((response) => {
        return response?.param;
      })
      .catch((error) => {
        throw error;
      });
  },
};
