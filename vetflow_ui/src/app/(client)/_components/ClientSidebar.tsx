"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface ClientSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export default function ClientSidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
}: ClientSidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard",       icon: "home",           href: "/dashboard" },
    { label: "My Pets",         icon: "pets",           href: "/pets" },
    { label: "Bookings",        icon: "calendar_month", href: "/booking" },
    { label: "Medical Records", icon: "description",    href: "#" },
  ];

  const sidebarContent = (isMobile: boolean) => (
    <>
      {/* Decorative top accent stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-container to-[#855300]" />

      {/* Header: logo + toggle */}
      {!isMobile && collapsed ? (
        /* Collapsed desktop: just the centred toggle button */
        <div className="flex justify-center items-center py-5 mb-6">
          <button
            id="sidebar-toggle-btn"
            aria-label="Toggle Navigation Sidebar"
            onClick={onToggle}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant group"
          >
            <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:scale-110">
              menu
            </span>
          </button>
        </div>
      ) : (
        /* Expanded desktop or any mobile: logo + action button */
        <div className="flex items-center justify-between px-4 py-5 mb-6">
          <div className="flex items-center gap-3">
            <img src="/vetflow-logo.png" alt="VetFlow Logo" className="w-9 h-9 object-contain flex-shrink-0" />
            <div>
              <span className="font-extrabold text-lg text-primary tracking-tight leading-none block">VetFlow</span>
              <span className="text-[9px] uppercase tracking-widest text-on-surface-variant opacity-50 mt-0.5 block">Clinical Suite</span>
            </div>
          </div>
          {isMobile ? (
            <button
              aria-label="Close navigation"
              onClick={onMobileClose}
              className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          ) : (
            <button
              id="sidebar-toggle-btn"
              aria-label="Toggle Navigation Sidebar"
              onClick={onToggle}
              className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-200 text-on-surface-variant group"
            >
              <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:scale-110">
                menu_open
              </span>
            </button>
          )}
        </div>
      )}

      {/* Nav items */}
      <nav className={`flex-1 space-y-0.5 ${!isMobile && collapsed ? "px-0 flex flex-col items-center" : "px-3"}`}>
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "#" && item.href !== "/" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.label}
              href={item.href}
              title={!isMobile && collapsed ? item.label : undefined}
              className={`group relative flex items-center rounded-xl transition-all duration-200 ${
                isActive
                  ? "text-primary bg-primary/10 font-bold"
                  : "text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface"
              } ${
                !isMobile && collapsed
                  ? "w-11 h-11 justify-center"
                  : "px-3 py-3"
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                style={isActive ? { fontVariationSettings: '"FILL" 1' } : undefined}
              >
                {item.icon}
              </span>
              <span
                className={`text-sm whitespace-nowrap transition-all duration-200 ${
                  !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
                } ${
                  isActive ? "font-bold" : "font-semibold"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom actions */}
      <div className={`mt-auto space-y-0.5 pt-4 pb-6 border-t border-outline-variant/15 ${
        !isMobile && collapsed ? "flex flex-col items-center px-0" : "px-3"
      }`}>
        <a
          href="#"
          title={!isMobile && collapsed ? "Settings" : undefined}
          className={`group flex items-center rounded-xl text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-200 ${
            !isMobile && collapsed ? "w-11 h-11 justify-center" : "px-3 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110">settings</span>
          <span className={`text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
            !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
          }`}>Settings</span>
        </a>
        <a
          href="#"
          title={!isMobile && collapsed ? "Logout" : undefined}
          className={`group flex items-center rounded-xl text-error hover:bg-error/10 transition-all duration-200 ${
            !isMobile && collapsed ? "w-11 h-11 justify-center" : "px-3 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-200 group-hover:scale-110">logout</span>
          <span className={`text-sm font-semibold whitespace-nowrap transition-all duration-200 ${
            !isMobile && collapsed ? "w-0 ml-0 opacity-0 overflow-hidden" : "w-auto ml-3 opacity-100"
          }`}>Logout</span>
        </a>
      </div>
    </>
  );

  return (
    <>
      {/* ── Desktop sidebar (md+) ── */}
      <aside
        id="sidebar"
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 bg-white border-r border-outline-variant/20 z-40 shadow-xl shadow-primary/5 transition-all duration-300 ease-in-out overflow-hidden ${
          collapsed ? "w-[72px]" : "w-64"
        }`}
      >
        {sidebarContent(false)}
      </aside>

      {/* ── Mobile overlay backdrop ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      {/* ── Mobile drawer — slides down from topbar ── */}
      <aside
        className={`fixed top-[52px] left-0 right-0 bg-white border-b border-outline-variant/20 z-50 shadow-2xl flex flex-col md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        {sidebarContent(true)}
      </aside>
    </>
  );
}
