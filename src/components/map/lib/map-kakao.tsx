'use client';

import { useState, useEffect, useRef } from 'react';
import { Map, CustomOverlayMap, MarkerClusterer } from 'react-kakao-maps-sdk';
import RealEstateMarker from '../marker/real-estate-marker';
import NameValueRowMarker from '../marker/name-value-row-marker';
import NameValueColumnMarker from '../marker/name-value-column-marker';
import { useQuery, useQueries } from '@tanstack/react-query';
import {
  apiRealEstateAll,
  apiUnitCostByGu,
  apiUnitCostByDong,
} from '@/apis/map';
import { getLatLngByAddress } from '@/lib/kakaoGeocode';
import { mapViewChageLevel } from '@/const/const';
import { latLngByGuList } from '@/const/map';
import {
  RealEstateData,
  UnitCostByGuData,
  ViewMapCode,
} from '@/types/pages/map';
import { UnitCostByDongData } from '@/types/pages/map';

const MapKakao = ({
  centerProps,
  levelProps = mapViewChageLevel.viewRealEstateData,
  openDetailPopupData,
}: {
  centerProps?: { lat: number; lng: number } | null;
  levelProps?: number;
  openDetailPopupData?: any;
}) => {
  const clustererRef = useRef<kakao.maps.MarkerClusterer | null>(null);
  const [center, setCenter] = useState<{ lat: number; lng: number }>({
    lat: 37.5747375,
    lng: 126.8975858,
  });
  const [level, setLevel] = useState(levelProps);
  const [viewMapType, setViewMapType] = useState<ViewMapCode | null>(
    'realEstate'
  );

  const [dataDong, setDataDong] = useState<any>({});
  const [dataDongList, setDataDongList] = useState<UnitCostByDongData[]>([]);

  const { data: dataRealEstate, refetch: refetchRealEstateAll } = useQuery({
    queryKey: ['apiRealEstateAll'],
    queryFn: async ({ queryKey }) => {
      const res = await apiRealEstateAll.getRealEstateAllData();
      return res ? res?.buildingInfos : [];
    },
    // enabled: false,
  });

  const { data: dataGu, refetch: refetchUnitCostByGu } = useQuery({
    queryKey: ['apiUnitCostByGu'],
    queryFn: async ({ queryKey }) => {
      const res = await apiUnitCostByGu.getUnitCostByGuData();
      if (res && res?.sigunguUnitCosts) {
        return res.sigunguUnitCosts;
      }
      return [];
    },
    // enabled: false,
  });

  const dataDongQueries = useQueries({
    queries: (dataGu ?? []).map((gu) => ({
      queryKey: ['apiUnitCostByDong', gu.regionCode], // 각 regionCode별로 분리
      queryFn: async () => {
        const res = await apiUnitCostByDong.getUnitCostByDongData(
          gu.regionCode
        );

        if (res && res?.dongUnitCosts) {
          await getDongAddress(gu.regionCode, res.dongUnitCosts);
          await setDongDataWithAddress(gu.regionCode);
          return res.dongUnitCosts;
        }

        return [];
      },
      enabled: !!gu.regionCode, // regionCode가 존재할 때만 실행
    })),
  });

  const getDongAddress = async (
    guRegionCode: string,
    _dataDongByOneGu: UnitCostByDongData[]
  ) => {
    if (!dataGu || !_dataDongByOneGu) return;

    let _dataDong: any = dataDong;
    _dataDong[guRegionCode] = _dataDongByOneGu;

    await dataGu.map((gu) => {
      let _address: string = '서울특별시';
      if (gu?.regionCode === guRegionCode) {
        _dataDong[guRegionCode].map((dong: UnitCostByDongData, j: number) => {
          if (dong?.regionName) {
            _address =
              '서울특별시' + ' ' + gu.regionName + ' ' + dong.regionName;
            _dataDong[guRegionCode][j] = { ...dong, address: _address };
          }
        });
      }
    });

    setDataDong(_dataDong);
  };

  const setDongDataWithAddress = (guRegionCode: string) => {
    if (!dataDong || !dataDong[guRegionCode]) return;
    let _dataDong: any = dataDong;
    let _dataDongList: any = dataDongList;

    _dataDong[guRegionCode].map((dong: UnitCostByDongData, i: number) => {
      if (dong?.address) {
        getLatLngByAddress(dong.address).then(({ lat, lng }) => {
          const _d = {
            ...dong,
            latitude: lat,
            longitude: lng,
          };
          _dataDong[guRegionCode][i] = _d;
          _dataDongList.push(_d);
        });
      }
    });

    setDataDong(_dataDong);
    setDataDongList(_dataDongList);
  };

  useEffect(() => {
    if (level < mapViewChageLevel.viewDongData) {
      setViewMapType('realEstate');
    } else if (level < mapViewChageLevel.viewGuData) {
      setViewMapType('dong');
    } else {
      setViewMapType('gu');
    }
  }, [level]);

  useEffect(() => {
    if (
      !centerProps ||
      !center ||
      (centerProps.lat === center.lat && centerProps.lng === center.lng)
    )
      return;

    setCenter(centerProps);
  }, [centerProps, center]);

  const handleZoomChanged = (map: any) => {
    // console.log('zoom', map.getLevel(), level);
    const _level = map.getLevel();

    const latlng = map.getCenter();
    setCenter({ lat: latlng.getLat(), lng: latlng.getLng() });

    if (_level >= mapViewChageLevel.viewDongData)
      clustererRef.current && clustererRef.current.clear();
    setLevel(_level);
  };

  const handleSelectMarker = (value: RealEstateData | any) => {
    if (viewMapType == 'realEstate') openDetailPopupData(value);

    if (value?.latitude && value?.longitude)
      setCenter({
        lat: value.latitude,
        lng: value.longitude,
      });
  };

  const getLatLng = (v: UnitCostByGuData) => {
    if (!v) return;
    const target = latLngByGuList.filter((f) => {
      return v.regionCode == f.regionCode;
    })[0];

    if (target) {
      return { lat: target.latitude, lng: target.longitude };
    }
    return null;
  };

  // <CustomOverlayMap /> 로 만든 마커 zoom(lever)의 따라 크기 커스텀 (원하는 비율로)
  const getScale = (level: number, viewType: ViewMapCode) => {
    if (viewType == 'realEstate') return 1 + (2 - level) * 0.15;
    else if (viewType == 'dong') return 1.5 + (1 - level) * 0.15;
    else return 1.7 + (1 - level) * 0.15;
  };

  const MarkerClustererStyle = {
    borderRadius: '100px',
    color: '#FFF',
    textAlign: 'center',
    fontFamily: 'Pretendard',
    fontSize: 25,
    fontStyle: 'normal',
    fontWeight: 600,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <Map
      key={viewMapType + '_' + level + '_' + (dataRealEstate?.length ?? 0)}
      center={center}
      style={{ width: '100%', height: '100%' }}
      level={level}
      onZoomChanged={handleZoomChanged}
    >
      {viewMapType == 'realEstate' && (
        <MarkerClusterer
          key={'cluster_' + (dataRealEstate?.length ?? 0)}
          ref={clustererRef}
          averageCenter={true} // 클러스터에 포함된 마커들의 평균 위치를 클러스터 마커 위치로 설정
          minLevel={mapViewChageLevel.viewRealEstateCount} // 클러스터 할 최소 지도 레벨
          calculator={[4, 5]} // [TODO] 25.11.25 calculator값(마커개수) 마다 적용될 스타일을 지정한다
          styles={[
            {
              width: '30px',
              height: '30px',
              border: '2px solid var(--2, #00C1B1)',
              backgroundColor: 'rgba(0, 193, 177, 0.80)',
              ...MarkerClustererStyle,
            },
            {
              width: '40px',
              height: '40px',
              border: '2px solid var(--3, #1AC200)',
              backgroundColor: 'rgba(26, 194, 0, 0.80)',

              ...MarkerClustererStyle,
            },
            {
              width: '50px',
              height: '50px',
              border: '2px solid var(--1, #006AEB)',
              backgroundColor: 'rgba(0, 106, 235, 0.80)',
              ...MarkerClustererStyle,
            },
          ]}
        >
          {dataRealEstate &&
            dataRealEstate?.length > 0 &&
            dataRealEstate.map((v: RealEstateData, i: number) => {
              if (!v.latitude || !v.longitude) return;
              return (
                <CustomOverlayMap
                  key={'realestate' + i}
                  position={{ lat: v.latitude, lng: v.longitude }}
                  yAnchor={1}
                >
                  <div
                    onClick={() => handleSelectMarker(v)}
                    style={{
                      transform: `scale(${getScale(level, 'realEstate')})`,
                      transformOrigin: 'bottom center',
                    }}
                  >
                    <RealEstateMarker data={v} />
                  </div>
                </CustomOverlayMap>
              );
            })}
        </MarkerClusterer>
      )}

      {viewMapType == 'dong' &&
        dataDongList &&
        dataDongList.map((v: UnitCostByDongData, j: number) => {
          if (v?.latitude == null || v?.longitude == null) return;
          return (
            <CustomOverlayMap
              key={'dong' + j}
              position={{ lat: v.latitude, lng: v.longitude }}
              yAnchor={1}
            >
              <div
                onClick={() => handleSelectMarker(v)}
                style={{
                  transform: `scale(${getScale(level, 'dong')})`,
                  transformOrigin: 'bottom center',
                }}
              >
                <NameValueRowMarker data={v} />
              </div>
            </CustomOverlayMap>
          );
        })}
      {viewMapType == 'gu' &&
        dataGu &&
        dataGu?.length > 0 &&
        dataGu?.map((v: UnitCostByGuData, i) => {
          const latlng = getLatLng(v);
          if (!latlng) return;

          return (
            <CustomOverlayMap key={'gu' + i} position={latlng} yAnchor={1}>
              <div
                onClick={() => handleSelectMarker(v)}
                style={{
                  transform: `scale(${getScale(level, 'gu')})`,
                  transformOrigin: 'bottom center',
                }}
              >
                <NameValueColumnMarker data={v} />
              </div>
            </CustomOverlayMap>
          );
        })}
    </Map>
  );
};

export default MapKakao;
