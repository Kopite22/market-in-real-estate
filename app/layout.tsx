import type { Metadata } from 'next';
import QueryProvider from '@/providers/query-provider';
import '@/assets/css/index.css';

export const metadata: Metadata = {
  title: 'MarketIn',
  description: '부동산 분석 서비스 - 데이터 기반 투자 인사이트',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.8.2/css/all.min.css"
        />
        <link rel="icon" type="image/png" href="/favicon.png" />
      </head>
      <body>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
