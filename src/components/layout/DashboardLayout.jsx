
import { useState } from "react";
import { Menu, Bell } from "lucide-react";

import Sidebar from "./SideBar";

export default function DashboardLayout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[var(--bg)]">

      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="min-w-0 flex-1">

 
        <header className="
          sticky top-0 z-30 flex h-[68px]
          items-center justify-between
          border-b border-[var(--border)]
          bg-[var(--bg)]/90 px-4
          backdrop-blur-xl
          lg:hidden
        ">

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-xl border border-[var(--border)] p-2.5 text-[var(--navy)] transition hover:bg-[var(--cream)]"
          >
            <Menu size={21} />
          </button>

          <h2 className="text-base font-extrabold text-[var(--navy)]">
            Hedayat <span className="text-[var(--burgundy)]">EduTech</span>
          </h2>

          <button
            aria-label="Notifications"
            className="rounded-xl p-2.5 text-[var(--navy)] transition hover:bg-[var(--cream)]"
          >
            <Bell size={20} />
          </button>

        </header>


        <div className="min-h-[calc(100vh-68px)]">
          {children}
        </div>

      </main>
    </div>
  );
}
