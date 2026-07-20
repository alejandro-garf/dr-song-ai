import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[260px_1fr] h-screen overflow-hidden bg-ios-bg">
      <Sidebar />
      <div className="flex flex-col overflow-y-auto">
        <Topbar />
        <main className="px-6 py-5 pb-12">
          {children}
        </main>
      </div>
    </div>
  );
}
