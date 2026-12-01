import {
  BanknotesIcon,
  ClockIcon,
  UserGroupIcon,
  InboxIcon,
} from '@heroicons/react/24/outline';
import { lusitana } from '@/app/ui/fonts';
// ===== 14. Next.js 4 : Grouping components (슬라이드 13) =====
// 1. fetchCardData 임포트
import { fetchCardData } from '@/app/lib/data';
// PPR (슬라이드 19) : 요청 시점에 렌더링되는 dynamic 컴포넌트임을 표시
import { connection } from 'next/server';

const iconMap = {
  collected: BanknotesIcon,
  customers: UserGroupIcon,
  pending: ClockIcon,
  invoices: InboxIcon,
};

// 2. CardWrapper() 안에서 fetchCardData 를 호출해 data fetching 하고 주석 제거
// → 카드 4개를 하나의 그룹으로 묶어서 동시에 로드 (UI 가 하나씩 툭툭 튀어나오는 popping 방지)
export default async function CardWrapper() {
  await connection();
  const {
    numberOfInvoices,
    numberOfCustomers,
    totalPaidInvoices,
    totalPendingInvoices,
  } = await fetchCardData();

  return (
    <>
      <Card title="Collected" value={totalPaidInvoices} type="collected" />
      <Card title="Pending" value={totalPendingInvoices} type="pending" />
      <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
      <Card
        title="Total Customers"
        value={numberOfCustomers}
        type="customers"
      />
    </>
  );
}

// ===== 14. Next.js 3 : <Card> (슬라이드 31~32) : dashboard/page.tsx 에서 직접 임포트해서 사용 =====
export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: 'invoices' | 'customers' | 'pending' | 'collected';
}) {
  const Icon = iconMap[type];

  return (
    <div className="rounded-xl bg-gray-50 p-2 shadow-sm">
      <div className="flex p-4">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="ml-2 text-sm font-medium">{title}</h3>
      </div>
      <p
        className={`${lusitana.className}
          truncate rounded-xl bg-white px-4 py-8 text-center text-2xl`}
      >
        {value}
      </p>
    </div>
  );
}
