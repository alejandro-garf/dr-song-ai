import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[238px_1fr] h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-col overflow-y-auto">
        <Topbar />
        <main className="px-[30px] py-[26px] pb-[60px]">
          {children}
        </main>
      </div>
    </div>
  );
}
