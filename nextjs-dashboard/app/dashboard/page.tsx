// ==================== 14. Next.js 3 ====================
// ===== Creating Layouts and Pages : dashboard page (슬라이드 8~9) =====
// Next.js 는 파일 시스템 라우팅 : app/dashboard/page.tsx → localhost:3000/dashboard
// 처음 만든 코드 (Fetching Data 단원에서 아래 코드로 바뀌어서 주석 처리)
// export default function Page() {
//   return <p> Dashboard Page </p>;
// }

// ===== Fetching Data : overview page (슬라이드 24~35) =====
import { Card } from '@/app/ui/dashboard/cards';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import { lusitana } from '@/app/ui/fonts';
// data.ts 에 모아둔 쿼리 함수들을 임포트 (슬라이드 23, 26)
import {
  fetchRevenue,
  fetchLatestInvoices,
  fetchCardData,
} from '@/app/lib/data';

// 빌드할 때 미리 만들지 않고(static prerender X), 접속할 때마다 서버에서 렌더링
// → DB 연결 전에도 Vercel 배포(build)가 실패하지 않음
export const dynamic = 'force-dynamic';

// async 로 선언한 비동기 서버 컴포넌트 → await 를 사용해서 data fetching 가능
export default async function Page() {
  // Request waterfalls (슬라이드 33~34) : fetchRevenue() 가 끝난 뒤에 fetchLatestInvoices() 가 실행됨
  const revenue = await fetchRevenue(); // revenue 테이블의 모든 데이터
  const latestInvoices = await fetchLatestInvoices(); // SQL 로 최근 5개 인보이스만 가져옴 (슬라이드 29~30)
  // fetchCardData() 안에서는 Promise.all() 로 쿼리 3개를 동시에 실행 (슬라이드 35, Parallel data fetching)
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      {/* <Card> (슬라이드 31~32) : 주석 제거 */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        {/* <RevenueChart> (슬라이드 25~28), <LatestInvoices> (슬라이드 29~30) : 주석 제거 */}
        <RevenueChart revenue={revenue} />
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}
