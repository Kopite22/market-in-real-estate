'use client';

import { useState, useEffect } from 'react';
import LineChartRecharts from '../basic/line-chart-recharts';
import SelectSingle from '@/components/common/atom/select/select-single';
import { useQuery } from '@tanstack/react-query';
import {
  apiExclusiveAreaListOfRealEstate,
  apiRealEstateTradeList,
} from '@/apis/map';
import { icons } from '@/assets/icons';

const RealEstatePricesLineChart = ({
  realEstateId,
}: {
  realEstateId: string;
}) => {
  const [selectedExclusiveArea, setSelectedExclusiveArea] =
    useState<string>('');

  const {
    data: exclusiveAreaList,
    refetch: refetchExclusiveAreaListOfRealEstate,
    isLoading: isLoadingEA,
    isFetching: isFetchingEA,
  } = useQuery({
    queryKey: ['apiExclusiveAreaListOfRealEstate', realEstateId],
    queryFn: async ({ queryKey }) => {
      const res =
        await apiExclusiveAreaListOfRealEstate.getExclusiveAreaListOfRealEstate(
          queryKey[1]
        );
      if (res && res.privateAreas && res.privateAreas.length > 0) {
        setSelectedExclusiveArea(res.privateAreas[0]);
        return res.privateAreas;
      }
      return [];
    },
    // enabled: false,
  });

  const {
    data: realEstateTradeList,
    refetch: refetchRealEstateTradeList,
    isLoading: isLoadingET,
    isFetching: isFetchingET,
  } = useQuery({
    queryKey: ['apiRealEstateTradeList', realEstateId, selectedExclusiveArea],
    queryFn: async ({ queryKey }) => {
      const res = await apiRealEstateTradeList.getRealEstateTradeList(
        queryKey[1],
        queryKey[2]
      );
      if (res && res?.aptTrades) {
        // 연속된 값에서 "tradeDate"와 "tradeAmount" 두개 모두 같은 값인 경우는 <"거래취소">로 인식하고 값에서 제외  25.12.16
        const uniqueList = res.aptTrades.reduce((acc: any[], cur: any) => {
          const exists = acc.some(
            (item) =>
              item.tradeDate === cur.tradeDate &&
              item.tradeAmount === cur.tradeAmount
          );
          if (!exists) acc.push(cur);
          return acc;
        }, []);
        return [...uniqueList].reverse();
      }
      return [];
    },
    enabled: false,
  });

  useEffect(() => {
    if (!selectedExclusiveArea) return;

    refetchRealEstateTradeList();
  }, [selectedExclusiveArea]);

  return (
    <>
      <div>
        <h3 className="mb-5 text-[#000] not-italic font-semibold leading-[100%] text-[1.32rem] xs: text-2xl ">
          한눈에 보는 시세 변화
        </h3>
        <div className="mr-[15px]">
          <div className="flex justify-end items-center text-[#C4C4C4] text-[13px]">
            전용면적
          </div>
          <div className="flex justify-end items-center">
            <SelectSingle
              value={selectedExclusiveArea}
              selectedValue={setSelectedExclusiveArea}
              optionList={exclusiveAreaList}
            />
          </div>
          {realEstateTradeList ? (
            <div className="mt-6 rounded-3xl bg-[#F9F9F9]">
              <LineChartRecharts
                cssChart="w-full h-[250px]"
                useBrush={false}
                data={realEstateTradeList}
                dataKeyX="tradeDate"
                dataKeyY="tradeAmount"
                labelX="D"
                labelTootip={{
                  title: 'D',
                  unitSize: 10000,
                  splitUnitSize: 100000000,
                  unitSizeText: '억',
                }}
                cssLineChartMargin={{
                  top: 10,
                  right: 5,
                  bottom: 0,
                  left: 0,
                }}
              />
            </div>
          ) : (
            !(isLoadingEA || isFetchingEA || isLoadingET || isFetchingET) && (
              <div className="flex flex-col items-center justify-center mt-6">
                <img src={icons.homeSold} />
                <p className="text-[#717171] text-center text-xl not-italic font-semibold leading-[100%]">
                  시세 정보가 존재하지 않아요
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </>
  );
};

export default RealEstatePricesLineChart;
