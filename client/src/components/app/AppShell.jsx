import Sidebar from '@/components/app/Sidebar';
import BottomNav from '@/components/app/BottomNav';
import TopBar from '@/components/app/TopBar';

export default function AppShell({ children, title }) {
  return (
    <div className="flex min-h-screen bg-mint-50">
      <Sidebar />
      <div className="flex min-h-screen flex-1 flex-col">
        <TopBar title={title} />
        <main className="flex-1 pb-24 lg:pb-10">
          <div className="mx-auto w-full max-w-5xl px-5 lg:px-10 lg:py-8">{children}</div>
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
