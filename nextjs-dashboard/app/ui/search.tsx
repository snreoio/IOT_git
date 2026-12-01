// ==================== 14. Next.js 4 ====================
// ===== Adding the search functionality (슬라이드 23~35) =====
// 'use client' : 사용자 입력을 받아야 하므로 클라이언트 컴포넌트
'use client';

import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
// useSearchParams : 현재 URL 의 파라미터에 접근 (/dashboard/invoices?page=1&query=pending → {page:'1', query:'pending'})
// usePathname     : URL 의 pathname 반환 (/dashboard/invoices)
// useRouter       : 클라이언트 컴포넌트 안에서 경로를 이동
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
// Debouncing (슬라이드 30~31) : 타이핑할 때마다 쿼리가 나가는 문제 → 타이핑을 멈추면 실행
import { useDebouncedCallback } from 'use-debounce';

export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // [슬라이드 24] 처음 코드 : 입력값을 콘솔에만 출력
  // function handleSearch(term: string) {
  //   console.log(term);
  // }

  // [슬라이드 25~26] URLSearchParams 로 query 파라미터를 만들고 replace 로 URL 업데이트 (새로고침 없음)
  // function handleSearch(term: string) {
  //   const params = new URLSearchParams(searchParams);
  //   if (term) {
  //     params.set('query', term);
  //   } else {
  //     params.delete('query');
  //   }
  //   replace(`${pathname}?${params.toString()}`);
  // }

  // [슬라이드 31] handleSearch 내용을 useDebouncedCallback() 으로 감쌈 → 타이핑을 멈춘 뒤 300ms 후에 실행
  const handleSearch = useDebouncedCallback((term: string) => {
    console.log(`Searching... ${term}`);
    const params = new URLSearchParams(searchParams);
    // [슬라이드 35] 새로 검색이 시작되면 page 를 1 로 세팅
    params.set('page', '1');
    if (term) {
      params.set('query', term);
    } else {
      params.delete('query');
    }
    // 예) "lee" 검색 → /dashboard/invoices?page=1&query=lee
    replace(`${pathname}?${params.toString()}`);
  }, 300);

  return (
    <div className="relative flex flex-1 flex-shrink-0">
      <label htmlFor="search" className="sr-only">
        Search
      </label>
      <input
        className="peer block w-full rounded-md border border-gray-200 py-[9px] pl-10 text-sm outline-2 placeholder:text-gray-500"
        placeholder={placeholder}
        // [슬라이드 24] onChange 리스너가 input 의 변화를 감지하면 handleSearch 를 호출
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        // [슬라이드 27] URL 과 입력 필드를 동기화 : 공유된 URL 로 들어와도 검색어가 채워져 있음
        defaultValue={searchParams.get('query')?.toString()}
      />
      <MagnifyingGlassIcon className="absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-gray-500 peer-focus:text-gray-900" />
    </div>
  );
}
