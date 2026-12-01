import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  // ===== 14. Next.js 4 : Partial Prerendering (PPR) (슬라이드 19) =====
  // PPR 활성화. 'incremental' = layout/page 에서 experimental_ppr = true 로 켠 경로에만 적용
  // 정식 버전(15.5)에서는 "canary 버전에서만 가능" 에러가 나서, 슬라이드대로 canary 로 변경함
  // (최신 canary 는 Next 16 이라 ppr 옵션이 cacheComponents 로 바뀌어서, ppr 이 남아 있는 마지막 15.x canary 를 사용)
  experimental: {
    ppr: 'incremental',
  },
};

export default nextConfig;
