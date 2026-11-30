// ==================== 14. Next.js 3 ====================
// ===== Navigating Between Pages: Showing active links (슬라이드 16) =====
// usePathname() 은 hook 이라서 클라이언트 컴포넌트에서만 사용 가능 → 'use client'
'use client';

import {
  UserGroupIcon,
  HomeIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
// ===== Navigating Between Pages: <Link /> (슬라이드 13~14) =====
// <a> 대신 <Link> 를 쓰면 Client-side 네비게이션 → 페이지를 이동해도 Full refresh 가 일어나지 않음
import Link from 'next/link';
import { usePathname } from 'next/navigation';
// 조건에 따라 className 을 바꿀 수 있는 clsx
import clsx from 'clsx';

// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
// ===== Sidebar 메뉴 이름 (슬라이드 15) : dashboard 내의 route 별로 아이콘, 이름을 지정 =====
const links = [
  { name: 'Home', href: '/dashboard', icon: HomeIcon },
  {
    name: 'Invoices',
    href: '/dashboard/invoices',
    icon: DocumentDuplicateIcon,
  },
  // "Customers" 를 "고객" 으로 변경
  { name: '고객', href: '/dashboard/customers', icon: UserGroupIcon },
];

export default function NavLinks() {
  // 현재 경로 (예: '/dashboard/invoices')
  const pathname = usePathname();

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                // 현재 페이지의 링크는 다른 색으로 표시 (active link)
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )}
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </>
  );
}
