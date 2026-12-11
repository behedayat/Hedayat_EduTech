
import { useState } from "react";
import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Wallet,
  BarChart3,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Library,
  X,
  HelpCircle,
  ShieldCheck,
  Sparkles,
  BookMarked,
  School,
  Clock3,
  ClipboardCheck,
  FileText,
  Award,
  MessageSquare,
  Bell,
  Megaphone,
  CreditCard,
  Receipt,
  TrendingUp,
  UserCog,
  Building2,
  FolderOpen,
  Headphones,
  UserRoundCheck,
  CalendarCheck,
  FileChartColumn,
  BookCopy,
  CircleHelp,
} from "lucide-react";

const menuGroups = [
  {
    title: "WORKSPACE",
    items: [
      {
        label: "Dashboard Overview",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "Calendar",
        path: "/dashboard/calendar",
        icon: CalendarDays,
      },
      {
        label: "My Tasks",
        path: "/dashboard/tasks",
        icon: ClipboardCheck,
      },
    ],
  },
  {
    title: "ACADEMIC MANAGEMENT",
    items: [
      {
        label: "Students",
        path: "/dashboard/students",
        icon: Users,
      },
      {
        label: "Teachers",
        path: "/dashboard/teachers",
        icon: GraduationCap,
      },
      {
        label: "Courses",
        path: "/dashboard/courses",
        icon: BookOpen,
      },
      {
        label: "Subjects",
        path: "/dashboard/subjects",
        icon: BookMarked,
      },
      {
        label: "Classes & Sections",
        path: "/dashboard/classes",
        icon: School,
      },
      {
        label: "Enrollments",
        path: "/dashboard/enrollments",
        icon: ClipboardList,
      },
      {
        label: "Attendance",
        path: "/dashboard/attendance",
        icon: CalendarCheck,
      },
      {
        label: "Timetable",
        path: "/dashboard/timetable",
        icon: Clock3,
      },
      {
        label: "Assignments",
        path: "/dashboard/assignments",
        icon: FileText,
      },
      {
        label: "Exams & Results",
        path: "/dashboard/exams",
        icon: Award,
      },
    ],
  },
  {
    title: "COMMUNICATION",
    items: [
      {
        label: "Announcements",
        path: "/dashboard/announcements",
        icon: Megaphone,
      },
      {
        label: "Messages",
        path: "/dashboard/messages",
        icon: MessageSquare,
      },
      {
        label: "Notifications",
        path: "/dashboard/notifications",
        icon: Bell,
      },
    ],
  },
  {
    title: "FINANCE MANAGEMENT",
    items: [
      {
        label: "Fee Management",
        path: "/dashboard/fees",
        icon: Receipt,
      },
      {
        label: "Payments",
        path: "/dashboard/payments",
        icon: CreditCard,
      },
      {
        label: "Expenses",
        path: "/dashboard/expenses",
        icon: Wallet,
      },
      {
        label: "Scholarships",
        path: "/dashboard/scholarships",
        icon: Award,
      },
    ],
  },
  {
    title: "RESOURCES",
    items: [
      {
        label: "Library",
        path: "/dashboard/library",
        icon: Library,
      },
      {
        label: "Study Materials",
        path: "/dashboard/materials",
        icon: FolderOpen,
      },
      {
        label: "E-Learning Content",
        path: "/dashboard/e-learning",
        icon: BookCopy,
      },
    ],
  },
  {
    title: "REPORTS & ANALYTICS",
    items: [
      {
        label: "Analytics Overview",
        path: "/dashboard/analytics",
        icon: BarChart3,
      },
      {
        label: "Academic Reports",
        path: "/dashboard/reports/academic",
        icon: FileChartColumn,
      },
      {
        label: "Financial Reports",
        path: "/dashboard/reports/financial",
        icon: TrendingUp,
      },
    ],
  },
  {
    title: "SYSTEM ADMINISTRATION",
    items: [
      {
        label: "User Management",
        path: "/dashboard/users",
        icon: UserCog,
      },
      {
        label: "Departments",
        path: "/dashboard/departments",
        icon: Building2,
      },
      {
        label: "Roles & Permissions",
        path: "/dashboard/roles",
        icon: ShieldCheck,
      },
      {
        label: "Settings",
        path: "/dashboard/settings",
        icon: Settings,
      },
    ],
  },
];

export default function Sidebar({ mobileOpen = false, onClose }) {
  const [collapsed, setCollapsed] = useState(false);

  const closeMobile = () => onClose?.();

  return (
    <>
    
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-[#111827]/60 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh flex-col overflow-hidden
          border-r border-[var(--border)]
          bg-[var(--bg)]
          shadow-[12px_0_45px_rgba(27,49,86,0.08)]
          transition-[width,transform] duration-300 ease-in-out
          w-[285px]
          ${collapsed ? "lg:w-[88px]" : "lg:w-[290px]"}
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:sticky lg:top-0 lg:translate-x-0 lg:shadow-none
        `}
      >
        <div className="absolute left-0 right-0 top-0 z-20 h-[3px] bg-gradient-to-r from-[var(--burgundy)] via-[var(--navy)] to-[var(--cream)]" />

     
        <div className="relative isolate shrink-0 overflow-hidden px-5 pb-5 pt-7">

   
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-gradient-to-br from-[var(--cream)]/80 via-[var(--bg)] to-[var(--navy)]/5">
            <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[var(--burgundy)]/10 blur-3xl animate-pulse" />
            <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-[var(--navy)]/10 blur-3xl animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          <div className="flex items-center gap-3">

         
            <div className="group/logo relative flex h-[60px] w-[60px] shrink-0 items-center justify-center">

    
              <div className="absolute inset-0 rounded-[22px] bg-[var(--burgundy)]/15 blur-xl transition-all duration-500 group-hover/logo:bg-[var(--burgundy)]/30" />

         
              <div className="absolute inset-0 rounded-[21px] border border-[var(--burgundy)]/25 animate-[spin_12s_linear_infinite]" />

    
              <div className="absolute inset-[5px] rounded-[17px] border border-dashed border-[var(--navy)]/25 animate-[spin_18s_linear_infinite_reverse]" />

          
              <div className="relative flex h-[49px] w-[49px] items-center justify-center overflow-hidden rounded-[16px] border border-white/80 bg-gradient-to-br from-white via-[#FFF9EF] to-[var(--cream)] p-2 shadow-[0_7px_20px_rgba(27,49,86,0.13)] transition-all duration-500 group-hover/logo:-translate-y-1 group-hover/logo:rotate-3 group-hover/logo:shadow-[0_12px_28px_rgba(81,1,21,0.18)]">

                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/90 to-transparent group-hover/logo:animate-[shimmer_1.2s_ease-in-out]" />

                <img
                  src="/favicon.svg"
                  alt="Hedayat EduTech"
                  className="relative z-10 h-full w-full object-contain animate-[bounce_4s_ease-in-out_infinite]"
                />
              </div>


             
            </div>

    
            <div
              className={`
                min-w-0 flex-1 overflow-hidden
                transition-all duration-300
                ${collapsed ? "lg:w-0 lg:flex-none lg:opacity-0" : "opacity-100"}
              `}
            >
              <h1 className="whitespace-nowrap text-[19px] font-black leading-tight tracking-[-0.8px] text-[var(--navy)]">
                Hedayat <span className="text-[var(--burgundy)]">EduTech</span>
              </h1>

              <p className="mt-1 whitespace-nowrap text-[8px] font-bold tracking-[1.45px] text-[var(--text)] opacity-65">
                LEARNING MANAGEMENT SYSTEM
              </p>

              <div className="mt-2 flex items-center gap-1.5">
                <span className="h-1 w-5 rounded-full bg-[var(--burgundy)]" />
                <span className="h-1 w-2 rounded-full bg-[var(--navy)]/50" />
                <span className="h-1 w-1 rounded-full bg-[var(--navy)]/30" />
              </div>
            </div>

 
            <button
              type="button"
              onClick={closeMobile}
              aria-label="Close sidebar"
              className="ml-auto rounded-xl p-2 text-[var(--text)] transition hover:bg-[var(--cream)] lg:hidden"
            >
              <X size={20} />
            </button>
          </div>

   
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="absolute -right-3 top-10 z-30 hidden h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[var(--navy)] shadow-md transition-all duration-200 hover:scale-110 hover:bg-[var(--cream)] lg:flex"
          >
            {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        </div>


        <div className="mx-5 shrink-0 border-t border-[var(--border)]" />

    
        <nav className="sidebar-scrollbar flex-1 space-y-6 overflow-x-hidden overflow-y-auto px-3.5 py-5">

          {menuGroups.map((group) => (
            <section key={group.title}>

   
              <div
                className={`
                  mb-2.5 flex items-center gap-2 px-3
                  ${collapsed ? "lg:justify-center lg:px-0" : ""}
                `}
              >
                <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[var(--burgundy)] opacity-70" />

                <p
                  className={`
                    whitespace-nowrap text-[9px] font-extrabold
                    tracking-[1.35px] text-[var(--text)] opacity-50
                    ${collapsed ? "lg:hidden" : ""}
                  `}
                >
                  {group.title}
                </p>
              </div>

    
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === "/dashboard"}
                      onClick={closeMobile}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) => `
                        group relative flex h-[43px] items-center gap-3
                        overflow-hidden rounded-[12px] px-3
                        transition-all duration-200

                        ${
                          isActive
                            ? "bg-[var(--burgundy)] text-white shadow-[0_5px_15px_rgba(81,1,21,0.17)]"
                            : "text-[var(--text)] hover:bg-[var(--cream)] hover:text-[var(--burgundy)]"
                        }

                        ${collapsed ? "lg:justify-center lg:px-0" : ""}
                      `}
                    >
                      {({ isActive }) => (
                        <>
               
                          {isActive && (
                            <span className="absolute left-0 top-2 h-[27px] w-[3px] rounded-r-full bg-[var(--cream)]" />
                          )}

                  
                          <span
                            className={`
                              flex h-8 w-8 shrink-0 items-center justify-center
                              rounded-[9px] transition-all duration-200
                              ${
                                isActive
                                  ? "bg-white/10"
                                  : "group-hover:scale-105 group-hover:bg-white/70"
                              }
                            `}
                          >
                            <Icon
                              size={18}
                              strokeWidth={isActive ? 2.3 : 1.8}
                              className="transition-transform duration-200 group-hover:scale-110"
                            />
                          </span>

                    
                          <span
                            className={`
                              min-w-0 flex-1 truncate text-[12px]
                              font-semibold
                              ${collapsed ? "lg:hidden" : ""}
                            `}
                          >
                            {item.label}
                          </span>

                   
                          {isActive && (
                            <span
                              className={`
                                mr-1 h-1.5 w-1.5 shrink-0 rounded-full
                                bg-[var(--cream)]
                                shadow-[0_0_8px_rgba(245,234,213,0.7)]
                                ${collapsed ? "lg:hidden" : ""}
                              `}
                            />
                          )}
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </section>
          ))}
        </nav>


        <div className="shrink-0 border-t border-[var(--border)] bg-[var(--bg)]/95 px-3.5 pb-4 pt-3">

   
          <NavLink
            to="/dashboard/help"
            onClick={closeMobile}
            title={collapsed ? "Help & Support" : undefined}
            className={({ isActive }) => `
              mb-1 flex h-10 items-center gap-3 rounded-xl px-3
              text-[var(--text)] transition
              hover:bg-[var(--cream)] hover:text-[var(--navy)]
              ${isActive ? "bg-[var(--cream)] text-[var(--burgundy)]" : ""}
              ${collapsed ? "lg:justify-center lg:px-0" : ""}
            `}
          >
            <CircleHelp size={18} />
            <span className={`text-xs font-semibold ${collapsed ? "lg:hidden" : ""}`}>
              Help & Support
            </span>
          </NavLink>

    
          <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--cream)]/60 p-2.5">

            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--navy)] to-[#304D78] text-sm font-extrabold text-white shadow-md">
              A
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[var(--cream)] bg-emerald-500" />
            </div>

            <div className={`min-w-0 flex-1 ${collapsed ? "lg:hidden" : ""}`}>
              <p className="truncate text-[12px] font-bold text-[var(--navy)]">
                Administrator
              </p>

              <div className="mt-0.5 flex items-center gap-1">
                <ShieldCheck size={11} className="shrink-0 text-[var(--burgundy)]" />
                <p className="truncate text-[10px] font-medium text-[var(--text)]">
                  Super Admin
                </p>
              </div>
            </div>

            <button
              type="button"
              title="Logout"
              className={`rounded-lg p-2 text-[var(--text)] transition hover:bg-white hover:text-[var(--burgundy)] ${collapsed ? "lg:hidden" : ""}`}
            >
              <LogOut size={16} />
            </button>
          </div>

  
          <div
            className={`mt-3 flex items-center justify-center gap-1.5 text-[9px] text-[var(--text)] opacity-45 ${collapsed ? "lg:hidden" : ""}`}
          >
            <Sparkles size={11} />
            <span className="font-medium tracking-wide">
              Empowering Education Through Technology
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
