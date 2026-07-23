import type { Metadata } from 'next';
import AiInvestmentAnalysis from '@/page-components/ai-investment-analysis';

export const metadata: Metadata = {
  title: 'AI 투자 분석 | MarketIn',
};

export default function AiInvestmentAnalysisPage() {
  return <AiInvestmentAnalysis />;
}
