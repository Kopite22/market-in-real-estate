import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  webpack(config, { isServer }) {
    // 기존 SVG 파일 규칙 제거
    const fileLoaderRule = config.module.rules.find(
      (rule: any) => rule.test?.test?.('.svg')
    );

    if (fileLoaderRule) {
      fileLoaderRule.exclude = (filePath: string) =>
        filePath.endsWith('.svg');
    }

    // SVG ?raw → raw string (side-menu dangerouslySetInnerHTML 용)
    config.module.rules.push({
      test: /\.svg$/i,
      resourceQuery: /raw/,
      type: 'asset/source',
    });

    // 일반 SVG 파일은 URL 문자열로 처리 (<img src={...} /> 호환)
    config.module.rules.push({
      test: /\.svg$/i,
      resourceQuery: { not: [/raw/] },
      type: 'asset/resource',
    });

    return config;
  },
};

export default nextConfig;
