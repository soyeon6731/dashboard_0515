import { TopBar } from "./TopBar";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-100">
      <TopBar />
      <main className="mt-16 min-h-[calc(100vh-64px)]">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}
