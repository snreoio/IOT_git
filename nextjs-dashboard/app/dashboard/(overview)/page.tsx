// ==================== 14. Next.js 4 ====================
// /dashboard 페이지 (슬라이드 10 : dashboard 폴더에서 (overview) 폴더로 이동. URL 은 그대로 /dashboard)
//
// [이전 단원 기록]
// - Next.js 3 슬라이드 8~9 : export default function Page() { return <p> Dashboard Page </p>; }
// - Next.js 3 슬라이드 24~35 : 페이지에서 fetchRevenue / fetchLatestInvoices / fetchCardData 를 차례로 await
//   → fetchRevenue() 가 3초 지연되면 페이지 전체가 3초 늦게 뜨는 문제 (Request waterfall)
//
// ===== Streaming a component (슬라이드 11~13) =====
// 페이지에서 data fetch 를 모두 지우고, 각 컴포넌트가 자기 데이터를 직접 가져오게 바꿈
// 느린 컴포넌트는 <Suspense> 로 감싸고, 로딩되는 동안 fallback(스켈레톤)을 보여줌
// → 3초 걸리는 차트만 늦게 뜨고, 나머지는 먼저 화면에 나옴
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
// 슬라이드 13 : 네 개의 <Card /> 대신 <CardWrapper /> 로 묶음
import CardWrapper from '@/app/ui/dashboard/cards';
import { Suspense } from 'react';
import {
  RevenueChartSkeleton,
  LatestInvoicesSkeleton,
  CardsSkeleton,
} from '@/app/ui/skeletons';

// ===== Partial Prerendering (슬라이드 19) =====
// Next.js 3 때 넣었던 export const dynamic = 'force-dynamic' 은 페이지 전체를 dynamic 으로 만들어서 PPR 과 맞지 않음 → 삭제
// 대신 데이터를 가져오는 컴포넌트(CardWrapper, RevenueChart, LatestInvoices)에서 connection() 으로
// "요청 때마다 새로 렌더링" 을 표시 → 제목·SideNav 는 static shell, Suspense 안쪽만 dynamic hole 로 스트리밍

export default async function Page() {
  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* 슬라이드 13 : <CardWrapper /> 를 Suspense 로 감쌈 (fallback = CardsSkeleton) */}
        <Suspense fallback={<CardsSkeleton />}>
          <CardWrapper />
        </Suspense>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* 슬라이드 11 : <RevenueChart /> 를 Suspense 로 감싸고 revenue prop 삭제 */}
        <Suspense fallback={<RevenueChartSkeleton />}>
          <RevenueChart />
        </Suspense>
        {/* 슬라이드 12 : <LatestInvoices /> 도 같은 방법으로 스트리밍 */}
        <Suspense fallback={<LatestInvoicesSkeleton />}>
          <LatestInvoices />
        </Suspense>
      </div>
    </main>
  );
}
