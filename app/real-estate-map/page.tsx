import type { Metadata } from 'next';
import RealEstateMap from '@/page-components/real-estate-map';

export const metadata: Metadata = {
  title: '부동산 맵 | MarketIn',
};

export default function RealEstateMapPage() {
  return <RealEstateMap />;
}
