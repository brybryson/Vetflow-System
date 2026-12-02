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
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary-container to-secondary" />

      {/* Header: Logo + Title + Toggle Button */}
      <div
        className={`flex items-center py-5 mb-2 border-b border-outline-variant/10 min-h-[72px] relative transition-all duration-500 ease-in-out ${
          !isMobile && collapsed ? "justify-center px-0" : "justify-between px-4"
        }`}
      >
        {/* Brand Container (Logo + Title): Completely hides when collapsed */}
        <div
          className={`flex items-center transition-all duration-500 ease-in-out overflow-hidden ${
            !isMobile && collapsed
              ? "max-w-0 opacity-0 w-0 pointer-events-none flex-shrink-0"
              : "max-w-[170px] opacity-100"
          }`}
        >
          <img
            src="/vetflow-logo.png"
            alt="VetFlow Logo"
            className="w-9 h-9 object-contain flex-shrink-0 transition-transform duration-500 hover:scale-105"
          />
          <div className="ml-3 whitespace-nowrap">
            <span className="font-extrabold text-lg text-primary tracking-tight leading-none block">
              VetFlow
            </span>
            <span className="text-[9px] uppercase tracking-widest text-on-surface-variant opacity-60 mt-0.5 block">
              Clinical Suite
            </span>
          </div>
        </div>

        {/* Action Toggle Button / Close Button: Centered when collapsed */}
        {isMobile ? (
          <button
            aria-label="Close navigation"
            onClick={onMobileClose}
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-colors text-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        ) : (
          <button
            id="sidebar-toggle-btn"
            aria-label="Toggle Navigation Sidebar"
            onClick={onToggle}
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-xl bg-surface-container hover:bg-primary/10 hover:text-primary transition-all duration-300 text-on-surface-variant group"
          >
            <span className="material-symbols-outlined text-[20px] transition-transform duration-300 group-hover:scale-110">
              {collapsed ? "menu" : "menu_open"}
            </span>
          </button>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 space-y-1 overflow-x-hidden">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "#" && item.href !== "/" && pathname?.startsWith(item.href));
          return (
            <Link
              key={item.label}
              href={item.href}
              title={!isMobile && collapsed ? item.label : undefined}
              className={`group relative flex items-center rounded-xl transition-all duration-500 ease-in-out ${
                isActive
                  ? "text-primary bg-primary/10 font-bold"
                  : "text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface"
              } ${
                !isMobile && collapsed
                  ? "px-2.5 py-3 justify-center"
                  : "px-3.5 py-3"
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                style={isActive ? { fontVariationSettings: '"FILL" 1' } : undefined}
              >
                {item.icon}
              </span>
              <span
                className={`text-sm whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${
                  !isMobile && collapsed
                    ? "max-w-0 opacity-0 ml-0 pointer-events-none"
                    : "max-w-[160px] opacity-100 ml-3"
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
      <div className="mt-auto space-y-1 pt-4 pb-6 px-3 border-t border-outline-variant/15 overflow-x-hidden">
        <a
          href="#"
          title={!isMobile && collapsed ? "Settings" : undefined}
          className={`group flex items-center rounded-xl text-on-surface-variant hover:bg-surface-container/60 hover:text-on-surface transition-all duration-500 ease-in-out ${
            !isMobile && collapsed ? "px-2.5 py-3 justify-center" : "px-3.5 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
            settings
          </span>
          <span
            className={`text-sm font-semibold whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${
              !isMobile && collapsed
                ? "max-w-0 opacity-0 ml-0 pointer-events-none"
                : "max-w-[160px] opacity-100 ml-3"
            }`}
          >
            Settings
          </span>
        </a>
        <a
          href="#"
          title={!isMobile && collapsed ? "Logout" : undefined}
          className={`group flex items-center rounded-xl text-error hover:bg-error/10 transition-all duration-500 ease-in-out ${
            !isMobile && collapsed ? "px-2.5 py-3 justify-center" : "px-3.5 py-3"
          }`}
        >
          <span className="material-symbols-outlined text-[22px] flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
            logout
          </span>
          <span
            className={`text-sm font-semibold whitespace-nowrap transition-all duration-500 ease-in-out overflow-hidden ${
              !isMobile && collapsed
                ? "max-w-0 opacity-0 ml-0 pointer-events-none"
                : "max-w-[160px] opacity-100 ml-3"
            }`}
          >
            Logout
          </span>
        </a>
      </div>
    </>
  );

  return (
    <>
      {/* ── Desktop sidebar (md+) ── */}
      <aside
        id="sidebar"
        className={`hidden md:flex flex-col h-screen fixed left-0 top-0 bg-white border-r border-outline-variant/20 z-40 shadow-xl shadow-primary/5 transition-all duration-500 ease-in-out overflow-hidden ${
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

      {/* ── Mobile drawer ── */}
      <aside
        className={`fixed top-0 left-0 right-0 bg-white border-b border-outline-variant/20 z-50 shadow-2xl flex flex-col md:hidden transition-all duration-500 ease-in-out overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        {sidebarContent(true)}
      </aside>
    </>
  );
}
