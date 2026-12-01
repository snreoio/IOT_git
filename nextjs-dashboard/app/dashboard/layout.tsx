// ==================== 14. Next.js 3 ====================
// ===== Creating Layouts and Pages : dashboard layout (슬라이드 10~11) =====
// layout.tsx 로 여러 페이지에서 공통으로 사용하는 UI(왼쪽 SideNav)를 만듦
// Layout 컴포넌트가 children 을 prop 으로 받음 → dashboard 안의 모든 page.tsx 가 {children} 자리에 자동으로 nested 됨
// 페이지를 이동해도 page 컴포넌트만 업데이트되고 layout 은 re-render 되지 않음 → partial rendering
import SideNav from '@/app/ui/dashboard/sidenav';

// ===== 14. Next.js 4 : Partial Prerendering (슬라이드 19) =====
// dashboard 아래 경로에 PPR 적용. Suspense 로 감싸진 부분이 dynamic 으로 인식됨
export const experimental_ppr = true;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen flex-col md:flex-row md:overflow-hidden">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      <div className="flex-grow p-6 md:overflow-y-auto md:p-12">{children}</div>
    </div>
  );
}
