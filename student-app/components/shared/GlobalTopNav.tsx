"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, LayoutDashboard, LogIn, Download, GraduationCap, Car } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { useSession } from "next-auth/react";
import { useTranslation } from "@/hooks/useTranslation";
import { useSettingsStore } from "@/store/settingsStore";
import { useState, useEffect } from "react";
import NextImage from "next/image";

const HIDE_TOP_NAV_PREFIXES = [
  "/instructor",
  "/admin",
  "/student",
  "/dashboard",
  "/learn",
  "/leaderboard",
  "/profile",
  "/rto"
];

const PUBLIC_NAV_LINKS = [
  { label: "Curriculum", href: "/#courses" },
  { label: "Instructors", href: "/#instructors" },
  { label: "Gallery", href: "/#gallery" },
];

export function GlobalTopNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { t } = useTranslation();
  const { academyName, logoUrl } = useSettingsStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const shouldHide = HIDE_TOP_NAV_PREFIXES.some((prefix) => pathname.startsWith(prefix)) || pathname === '/' || pathname === '/login' || pathname === '/admin-portal-login';
  if (shouldHide) return null;

  const isLoginPage = pathname === '/login';
  const isLandingPage = pathname === '/';
  const isLoggedIn = !!session?.user;

  let dashboardRoute = "/dashboard";
  if (session?.user?.role === "ADMIN") dashboardRoute = "/admin/students";
  else if (session?.user?.role === "INSTRUCTOR") dashboardRoute = "/instructor/schedule";

  return (
    <div className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-3 sm:px-8 py-3 transition-all duration-200 ${
      scrolled
        ? 'bg-surface/95 backdrop-blur-xl border-b border-border shadow-flagship'
        : 'bg-surface/90 backdrop-blur-xl border-b border-border/80'
    }`}>
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shadow-sm overflow-hidden bg-primary text-white border border-border shrink-0">
          {logoUrl ? (
            <NextImage 
              src={logoUrl} 
              alt="Academy Logo" 
              width={40} 
              height={40} 
              priority={true} 
              className="w-[92%] h-[92%] object-contain" 
            />
          ) : (
            <Car className="w-5 h-5 text-white" />
          )}
        </div>
        <span className="font-display font-bold text-sm sm:text-lg leading-tight text-text-1 group-hover:text-primary transition-colors duration-200 truncate max-w-[140px] sm:max-w-none">
          {academyName}
        </span>
      </Link>

      {/* Public anchor nav — only on landing/public pages */}
      {isLandingPage && (
        <nav className="hidden md:flex items-center gap-1">
          {PUBLIC_NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-text-2 hover:text-text-1 rounded-lg hover:bg-surface-2 transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      <div className="flex items-center gap-1.5 md:gap-2 shrink-0">
        <LanguageToggle dropdownDirection="down" />
        <ThemeToggle />
        {isLoggedIn ? (
          <Link
            href={dashboardRoute}
            className="h-10 px-3 md:px-4 bg-primary text-white font-semibold text-xs md:text-sm rounded-full hover:bg-primary/90 shadow-sm transition-all flex items-center justify-center gap-1.5 shrink-0"
            title={t('nav.dashboard')}
          >
            <span className="hidden md:inline">{t('nav.dashboard')}</span>
            <LayoutDashboard className="w-4 h-4" />
          </Link>
        ) : !isLoginPage ? (
          <Link
            href="/login"
            className="h-10 px-3 md:px-4 bg-surface-2 border border-border hover:border-primary/40 text-text-1 font-semibold text-xs md:text-sm rounded-full transition-all flex items-center justify-center gap-1.5 shrink-0"
            title={t('nav.portal')}
          >
            <span className="hidden md:inline">{t('nav.portal')}</span>
            <User className="w-4 h-4" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
