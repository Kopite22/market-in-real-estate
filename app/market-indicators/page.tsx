import type { Metadata } from 'next';
import MarketIndicators from '@/page-components/market-indicators';

export const metadata: Metadata = {
  title: '시장 지표 | MarketIn',
};

export default function MarketIndicatorsPage() {
  return <MarketIndicators />;
}
