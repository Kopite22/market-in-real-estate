export const PAGE_ROUTER_PATH = {
  AiInvestmentAnalysis: '/ai-investment-analysis',
  EconomicIndicators: '/economic-indicators',
  MarketIndicators: '/market-indicators',
  RealEstateMap: '/real-estate-map',
} as const;

export type PageRouterPath = (typeof PAGE_ROUTER_PATH)[keyof typeof PAGE_ROUTER_PATH];
