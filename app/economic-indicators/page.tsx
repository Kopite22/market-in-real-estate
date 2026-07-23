import type { Metadata } from 'next';
import EconomicIndicators from '@/page-components/economic-indicators';

export const metadata: Metadata = {
  title: '경제 지표 | MarketIn',
};

export default function EconomicIndicatorsPage() {
  return <EconomicIndicators />;
}
