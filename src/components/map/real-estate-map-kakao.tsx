'use client';

import { useState } from 'react';
import MapKakao from './lib/map-kakao';
import RealEstateDetailPopup from './popup/real-estate-detail-popup';
import InputSearchBox from '../common/component-layout/input/input-search-box';
import { useQuery } from '@tanstack/react-query';
import { useKakaoLoader } from 'react-kakao-maps-sdk';
import { apiRealEstateSearch } from '@/apis/map';
import { InputValue } from '@/types/pages/input';
import { RealEstateSearchData } from '@/types/pages/map';

const RealEstateMapKakao = () => {
  const [isKakaoLoading] = useKakaoLoader({
    appkey: process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY!,
    libraries: ['services', 'clusterer'],
  });

  const [mapCenter, setMapCenter] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [useSearch, setUseSearch] = useState(true);
  const [searchVaule, setSearchVaule] = useState<InputValue>('');
  const [dataSearch, setDataSearch] = useState<
    RealEstateSearchData[] | ['NONE']
  >([]);
  const [openDetailPopupData, setViewDetailPopupData] = useState<any>(null);

  const {
    // data,
    isLoading,
    error,
    // refetch: refetchRealEstateSearch,
  } = useQuery({
    queryKey: ['apiRealEstateSearch', searchVaule],
    queryFn: async ({ queryKey }) => {
      const res = await apiRealEstateSearch.getRealEstateSearchData(
        queryKey[1]
      );

      if (res && res?.aptSearches.length > 0) {
        const result: RealEstateSearchData[] = res.aptSearches;
        setDataSearch(result);
      } else setDataSearch(['NONE']);
    },
    enabled: !!searchVaule,
  });

  const handleInputEnter = async (value: InputValue) => {
    if (!value) setDataSearch([]);
    if (searchVaule === value) await setSearchVaule('');
    await setSearchVaule(value);
  };

  const onClickDataSearchOne = (value: RealEstateSearchData) => {
    if (!value.latitude || !value.longitude) return;
    setDataSearch([]);
    setMapCenter({ lat: value.latitude, lng: value.longitude });
  };

  if (isKakaoLoading) return null;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
    >
      {useSearch && (
        <InputSearchBox
          dataSearch={dataSearch}
          onClickDataSearchOne={onClickDataSearchOne}
          handleInputEnter={handleInputEnter}
        />
      )}
      {openDetailPopupData && (
        <RealEstateDetailPopup
          data={openDetailPopupData}
          onClose={() => {
            setViewDetailPopupData(false);
            setUseSearch(true);
          }}
        />
      )}

      <MapKakao
        centerProps={mapCenter}
        openDetailPopupData={(v: boolean) => {
          setUseSearch(false);
          setViewDetailPopupData(v);
        }}
      />
    </div>
  );
};

export default RealEstateMapKakao;
