// ==================== 14. Next.js 4 ====================
// [Next.js 3 슬라이드 9] 처음 코드
// export default function Page() {
//   return <p>Invoices Page</p>;
// }

// ===== Starting code (슬라이드 21) =====
// <Search />        : 사용자가 특정 인보이스를 검색
// <CreateInvoice /> : Create Invoice 버튼
// <Table />         : 인보이스 출력
// <Pagination />    : 인보이스 페이지 사이를 이동
import Pagination from '@/app/ui/invoices/pagination';
import Search from '@/app/ui/search';
import Table from '@/app/ui/invoices/table';
import { CreateInvoice } from '@/app/ui/invoices/buttons';
import { lusitana } from '@/app/ui/fonts';
import { InvoicesTableSkeleton } from '@/app/ui/skeletons';
import { Suspense } from 'react';
// [슬라이드 34] fetchInvoicesPages 를 추가 → 검색어에 맞는 전체 페이지 수(totalPages) 반환
import { fetchInvoicesPages } from '@/app/lib/data';

// ===== Updating the table (슬라이드 28) =====
// searchParams : Next.js App Router 가 자동으로 넘겨주는 URL 쿼리 파라미터
// <Search> 는 클라이언트 컴포넌트라 useSearchParams() hook 을 쓰고,
// <Table> 은 직접 데이터를 가져오는 서버 컴포넌트라 page 의 searchParams prop 을 넘겨받음 (슬라이드 29)
export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || ''; // query 에 값이 없으면 빈 문자열
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchInvoicesPages(query);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Invoices</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Search invoices..." />
        <CreateInvoice />
      </div>
      {/* [슬라이드 28] 주석 제거 : Table 컴포넌트 안에서 fetchFilteredInvoices 가 쿼리문 처리 (페이지당 6개) */}
      {/* key 가 바뀔 때마다(검색어나 페이지 변경) 스켈레톤을 다시 보여줌 */}
      <Suspense key={query + currentPage} fallback={<InvoicesTableSkeleton />}>
        <Table query={query} currentPage={currentPage} />
      </Suspense>
      <div className="mt-5 flex w-full justify-center">
        {/* [슬라이드 34] Pagination 컴포넌트 주석 제거 */}
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}
