"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  Menu,
  Search,
  Sparkles,
  User,
  X,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/",
    label: "Dashboard",
    description: "Overview & metrics",
    icon: LayoutDashboard,
  },
  {
    href: "/predict",
    label: "Student Prediction",
    description: "Predict G3 grade",
    icon: Sparkles,
  },
  {
    href: "/analytics",
    label: "Model Analytics",
    description: "Compare algorithms",
    icon: BarChart3,
  },
  {
    href: "/about",
    label: "About Project",
    description: "Data & methodology",
    icon: BookOpen,
  },
];

const PAGE_TITLES: Record<string, { title: string; subtitle: string }> = {
  "/": {
    title: "Academic Dashboard",
    subtitle: "Student Performance Prediction Using Machine Learning",
  },
  "/predict": {
    title: "Student Prediction",
    subtitle: "Enter 30 student profile attributes (excluding G1 & G2)",
  },
  "/analytics": {
    title: "Model Analytics",
    subtitle: "Linear Regression vs. Decision Tree Regressor evaluation",
  },
  "/about": {
    title: "About Project",
    subtitle: "Dataset details, algorithms, metrics, and limitations",
  },
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const pageMeta = PAGE_TITLES[pathname] ?? {
    title: "StudentIQ",
    subtitle: "Academic Analytics Portal",
  };

  const renderNavLinks = (onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1.5" aria-label="Primary Navigation">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`group flex items-center gap-3 rounded-full px-4 py-2.5 transition-all duration-200 ${
              isActive
                ? "bg-[#C9F45B] text-[#252A27] font-semibold shadow-xs"
                : "text-[#252A27] hover:bg-[#F2F6F0]"
            }`}
          >
            <Icon
              className={`h-4 w-4 shrink-0 ${
                isActive
                  ? "text-[#252A27]"
                  : "text-[#858F87] group-hover:text-[#252A27]"
              }`}
            />
            <div className="flex flex-col min-w-0">
              <span className="text-sm leading-tight truncate">
                {item.label}
              </span>
            </div>
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex bg-[#EAF1E9] text-[#252A27]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-[#DCE5DC]">
        <div className="flex h-full flex-col justify-between p-5">
          <div>
            {/* Brand */}
            <Link
              href="/"
              className="flex items-center gap-3 px-2 pb-6 mb-5 border-b border-[#DCE5DC]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#C9F45B] text-[#252A27]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-bold tracking-tight text-[#252A27] leading-none">
                  StudentIQ
                </p>
                <p className="text-[11px] font-medium text-[#858F87] mt-1">
                  Academic Portal
                </p>
              </div>
            </Link>

            {renderNavLinks()}
          </div>

          {/* Sidebar Status Card */}
          <div className="rounded-2xl bg-[#F2F6F0] border border-[#DCE5DC] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#858F87]">
                Best Model
              </span>
              <span className="inline-flex items-center rounded-full bg-[#C9F45B] px-2 py-0.5 text-[10px] font-bold text-[#252A27]">
                Active
              </span>
            </div>
            <p className="text-sm font-bold text-[#252A27]">
              Linear Regression
            </p>
            <p className="text-xs text-[#858F87]">
              best_model.pkl • R² 0.1415
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#252A27]/25 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white h-full p-5 flex flex-col justify-between border-r border-[#DCE5DC] shadow-lg">
            <div>
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#DCE5DC]">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C9F45B] text-[#252A27]">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <span className="text-lg font-bold text-[#252A27]">
                    StudentIQ
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full p-1.5 text-[#252A27] hover:bg-[#F2F6F0]"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {renderNavLinks(() => setMobileOpen(false))}
            </div>
            <div className="rounded-2xl bg-[#F2F6F0] border border-[#DCE5DC] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#858F87]">
                Dataset Scope
              </p>
              <p className="text-xs font-medium text-[#252A27] mt-1">
                395 Math records • Target: G3
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#EAF1E9]/90 backdrop-blur-md border-b border-[#DCE5DC]">
          <div className="mx-auto max-w-6xl px-4 sm:px-8 h-18 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="lg:hidden rounded-full p-2 text-[#252A27] bg-white border border-[#DCE5DC] hover:bg-[#F2F6F0]"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="text-lg sm:text-xl font-bold tracking-tight text-[#252A27] truncate leading-tight">
                  {pageMeta.title}
                </h1>
                <p className="text-xs text-[#858F87] truncate hidden sm:block">
                  {pageMeta.subtitle}
                </p>
              </div>
            </div>

            {/* Pill Search / Status + Profile Area */}
            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/analytics"
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-white border border-[#DCE5DC] px-3.5 py-1.5 text-xs font-medium text-[#858F87] hover:text-[#252A27] hover:border-[#C5D3C5] transition-colors"
              >
                <Search className="h-3.5 w-3.5" />
                <span>UCI Math • 395 records</span>
              </Link>

              <div className="flex items-center gap-2 rounded-full bg-white pl-1.5 pr-3.5 py-1.5 border border-[#DCE5DC]">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C9F45B] text-[#252A27]">
                  <User className="h-3.5 w-3.5" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-semibold text-[#252A27] leading-none">
                    Student Portal
                  </p>
                  <p className="text-[10px] text-[#858F87] mt-0.5 leading-none">
                    ML Analytics
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-8 py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
