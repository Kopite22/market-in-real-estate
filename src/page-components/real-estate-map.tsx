'use client';

import dynamic from 'next/dynamic';
import PageLayOut from '@/components/common/page-layout';

const RealEstateMapKakao = dynamic(
  () => import('@/components/map/real-estate-map-kakao'),
  { ssr: false }
);

const RealEstateMap = () => {
  return (
    <PageLayOut.Container>
      <RealEstateMapKakao />
    </PageLayOut.Container>
  );
};

export default RealEstateMap;
