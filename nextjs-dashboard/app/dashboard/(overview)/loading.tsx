// ==================== 14. Next.js 4 ====================
// ===== Streaming a whole page (슬라이드 8) =====
// loading.tsx 는 특별한 Next.js 파일 : 페이지 콘텐츠가 로드되는 동안 대체 UI 를 보여줌
// <SideNav> 는 static 이라 바로 보이고, 로딩 중에도 다른 페이지로 이동할 수 있음 (중단 가능한 네비게이션)
// 처음 만든 코드 (아래 스켈레톤으로 바뀌어서 주석 처리)
// export default function Loading() {
//   return <div>Loading...</div>;
// }

// ===== Adding loading skeletons (슬라이드 9) =====
// 로딩 스켈레톤 = UI 의 단순화된 버전. 정적 파일에 포함되어 먼저 전송되고, 나머지는 스트리밍됨
// ===== Fixing the loading skeleton bug (슬라이드 10) =====
// dashboard/loading.tsx 는 invoices, customers 페이지에도 적용되는 문제가 있음
// → (overview) 폴더(Route Group)로 page.tsx 와 같이 옮김. ( ) 폴더는 URL 에서 빠지므로 주소는 그대로 /dashboard
import DashboardSkeleton from '@/app/ui/skeletons';

export default function Loading() {
  return <DashboardSkeleton />;
}
