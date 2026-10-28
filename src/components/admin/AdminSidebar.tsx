"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/ui/Icon";
import { logoutAction } from "@/lib/actions/auth";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar } from "@/store/uiSlice";

const NAV: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin/diplomas", label: "Diplomas", icon: "medal" },
  { href: "/admin/courses", label: "Courses", icon: "book" },
  { href: "/admin/settings", label: "Settings", icon: "settings" },
];

interface AdminSidebarProps {
  user: { name: string; email: string; role: string };
}

export function AdminSidebar({ user }: AdminSidebarProps) {
  const pathname = usePathname();
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed);
  const dispatch = useAppDispatch();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDoc = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const ini = initials(user.name);
  const roleLabel = user.role === "admin" ? "Administrator" : "Teacher";
  const label = cn(
    "overflow-hidden whitespace-nowrap transition-[opacity,max-width] duration-400 ease-out-soft",
    collapsed ? "md:max-w-0 md:opacity-0" : "max-w-45 opacity-100",
  );

  return (
    <aside
      data-collapsed={collapsed}
      className={cn(
        "relative z-5 flex w-full flex-col gap-7 bg-brand px-4 py-6 text-lilac transition-[width,flex-basis] duration-400 ease-out-soft md:flex-none",
        collapsed ? "md:w-22" : "md:w-67",
      )}
    >
      <button
        type="button"
        onClick={() => {
          dispatch(toggleSidebar());
          setMenuOpen(false);
        }}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        className="absolute top-8.5 -right-3.75 hidden size-7.5 items-center justify-center rounded-full border-2 border-white bg-sun p-0 text-sun-ink transition-[transform,background-color] duration-200 hover:scale-110 hover:bg-white md:flex"
      >
        <Icon
          name="chevronLeft"
          size={16}
          strokeWidth={3}
          className={cn("transition-transform duration-400 ease-out-soft", collapsed && "rotate-180")}
        />
      </button>

      <Link
        href="/"
        className={cn("flex items-center gap-3 px-2 no-underline", collapsed && "md:justify-center md:gap-0 md:px-0")}
      >
        <Image
          src="/brand/logo.png"
          alt="GenZ Academy logo"
          width={44}
          height={44}
          className="size-11 flex-none rounded-12 bg-white object-contain p-1.25"
        />
        <span className={cn("flex flex-col leading-tight", label)}>
          <span className="text-base font-extrabold text-white">GenZ</span>
          <span className="text-12 text-lilac-400">Admin panel</span>
        </span>
      </Link>

      <nav aria-label="Admin" className="flex flex-col gap-1 text-15 font-semibold">
        {NAV.map((item) => {
          const current = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={current ? "page" : undefined}
              aria-label={collapsed ? item.label : undefined}
              title={collapsed ? item.label : undefined}
              className={cn(
                "group flex items-center gap-3 rounded-12 px-3.5 py-3 no-underline transition-colors duration-200",
                current ? "bg-white text-brand hover:text-brand" : "text-lilac hover:bg-brand-600 hover:text-white",
                collapsed && "md:justify-center md:gap-0 md:px-0",
              )}
            >
              <Icon name={item.icon} size={20} className="flex-none transition-transform duration-300 group-hover:scale-112" />
              <span className={label}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div ref={menuRef} className="relative mt-auto">
        <div
          role="menu"
          aria-label="Account"
          hidden={!menuOpen}
          className={cn(
            "absolute z-20 flex animate-pop-in flex-col gap-1.5 rounded-18 border border-line-strong bg-white p-3.5 text-ink",
            collapsed ? "bottom-full left-0 mb-2.5 w-62.5 md:bottom-0 md:left-full md:mb-0 md:ml-3" : "inset-x-0 bottom-full mb-2.5",
          )}
        >
          <div className="flex items-center gap-3 border-b border-line-soft px-1.5 pt-1.5 pb-3">
            <span className="flex size-10.5 flex-none items-center justify-center rounded-full bg-sun text-15 font-extrabold text-sun-ink">
              {ini}
            </span>
            <span className="flex min-w-0 flex-col leading-snug">
              <span className="truncate text-15 font-extrabold">{user.name}</span>
              <span className="truncate text-13 text-muted">{roleLabel}</span>
            </span>
          </div>
          <Link
            role="menuitem"
            href="/admin/settings"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 rounded-10 p-2.5 text-sm font-bold text-ink no-underline hover:bg-canvas-admin hover:text-ink"
          >
            <span className="flex size-9 flex-none items-center justify-center rounded-10 bg-brand-100 text-brand">
              <Icon name="user" />
            </span>
            My account
          </Link>
          <form action={logoutAction}>
            <button
              role="menuitem"
              type="submit"
              className="group flex w-full items-center gap-3 rounded-10 border-0 bg-transparent p-2.5 text-left text-sm font-extrabold text-danger transition-colors duration-250 hover:bg-danger-100"
            >
              <span className="flex size-9 flex-none items-center justify-center rounded-full bg-danger-100 text-danger-500 transition-[background-color,color,transform] duration-450 ease-out-soft group-hover:rotate-180 group-hover:bg-danger-500 group-hover:text-white">
                <Icon name="power" size={20} strokeWidth={2.4} />
              </span>
              Log out
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-label={`Account menu for ${user.name}`}
          className={cn(
            "flex w-full items-center gap-3 rounded-14 border-0 bg-brand-600 p-3 text-left transition-colors duration-200 hover:bg-brand-450",
            collapsed && "md:justify-center md:gap-0 md:px-0",
          )}
        >
          <span className="flex size-10 flex-none items-center justify-center rounded-full bg-sun text-sm font-extrabold text-sun-ink">
            {ini}
          </span>
          <span className={cn("flex flex-1 flex-col leading-snug", label)}>
            <span className="text-sm font-bold text-white">{user.name}</span>
            <span className="text-12 text-lilac-400">{user.role === "admin" ? "Admin" : "Teacher"}</span>
          </span>
          <Icon
            name="chevronUp"
            strokeWidth={2.4}
            className={cn("flex-none text-lilac-400 transition-transform duration-300", menuOpen && "rotate-180", collapsed && "md:hidden")}
          />
        </button>
      </div>
    </aside>
  );
}
