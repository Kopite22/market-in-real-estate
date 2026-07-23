import { redirect } from 'next/navigation';
import { PAGE_ROUTER_PATH } from '@/const/page-router';

export default function RootPage() {
  redirect(PAGE_ROUTER_PATH.AiInvestmentAnalysis);
}
