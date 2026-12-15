"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, LayoutDashboard, Car, Menu, X, Calendar } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { useSession } from "next-auth/react";
import { useLanguageStore } from "@/store/languageStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useState, useEffect } from "react";
import NextImage from "next/image";

const HIDE_TOP_NAV_PREFIXES = [
  "/instructor",
  "/admin",
  "/student",
  "/dashboard",
  "/admin-portal-login"
];

const NAV_LABELS = {
  EN: {
    courses: "Courses",
    rtoPractice: "Free RTO Test",
    roadSigns: "Road Signs",
    bookLesson: "Book Lesson",
    signIn: "Sign In",
    dashboard: "My Portal",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  HI: {
    courses: "कोर्स",
    rtoPractice: "मुफ्त RTO टेस्ट",
    roadSigns: "सड़क संकेत",
    bookLesson: "क्लास बुक करें",
    signIn: "लॉग इन",
    dashboard: "मेरा पोर्टल",
    menuOpen: "मेनू खोलें",
    menuClose: "मेनू बंद करें",
  },
  TE: {
    courses: "కోర్సులు",
    rtoPractice: "ఉచిత RTO టెస్ట్",
    roadSigns: "రోడ్ సైన్లు",
    bookLesson: "క్లాస్ బుక్",
    signIn: "లాగిన్",
    dashboard: "నా పోర్టల్",
    menuOpen: "మెను తెరువు",
    menuClose: "మెను మూసివేయి",
  },
} as const;

export function GlobalTopNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { language } = useLanguageStore();
  const { academyName, logoUrl } = useSettingsStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const lang = (language?.toUpperCase() as keyof typeof NAV_LABELS) || "EN";
  const labels = NAV_LABELS[lang] || NAV_LABELS.EN;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const shouldHide = HIDE_TOP_NAV_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (shouldHide) return null;

  const isLoggedIn = !!session?.user;
  let dashboardRoute = "/student/dashboard";
  if ((session?.user as { role?: string } | undefined)?.role === "ADMIN") dashboardRoute = "/admin/students";

  const publicLinks = [
    { label: labels.courses, href: "/#courses" },
    { label: labels.rtoPractice, href: "/study" },
    { label: labels.roadSigns, href: "/signs" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-200 backdrop-blur-xl border-b border-border/80 text-text-1 ${
        scrolled ? "bg-surface/95 shadow-flagship" : "bg-surface/90 shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 h-16 gap-2">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden border border-border bg-surface-2 shrink-0 transition-transform duration-200 ease-spring group-hover:scale-105">
            {logoUrl ? (
              <NextImage
                src={logoUrl}
                alt={`${academyName} logo`}
                width={36}
                height={36}
                priority
                className="w-full h-full object-contain p-0.5"
              />
            ) : (
              <div className="w-full h-full bg-primary flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display font-bold text-[13px] min-[360px]:text-sm sm:text-base leading-tight truncate text-text-1">
              {academyName}
            </span>
            <span className="text-[11px] font-medium leading-none hidden lg:block text-text-2">
              Nandyal • RTO Certified
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {publicLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-semibold rounded-xl whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.98] ${
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-text-2 hover:text-text-1 hover:bg-surface-2"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <LanguageToggle dropdownDirection="down" />
          <ThemeToggle />

          <Link
            href="/booking"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 lg:px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold whitespace-nowrap shrink-0 shadow-sm transition-all duration-200 ease-spring active:scale-[0.97]"
          >
            <Calendar className="w-4 h-4 shrink-0" />
            <span>{labels.bookLesson}</span>
          </Link>

          {isLoggedIn ? (
            <Link
              href={dashboardRoute}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-2 rounded-xl border bg-surface-2 hover:bg-border/60 border-border text-text-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97]"
              aria-label={labels.dashboard}
            >
              <LayoutDashboard className="w-4 h-4 text-primary shrink-0" />
              <span className="hidden lg:inline">{labels.dashboard}</span>
            </Link>
          ) : (
            <Link
              href="/admin-portal-login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 lg:px-3.5 py-2 rounded-xl border bg-surface-2 hover:bg-border/60 border-border text-text-1 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-200 active:scale-[0.97]"
              aria-label={labels.signIn}
            >
              <User className="w-4 h-4 text-primary shrink-0" />
              <span className="hidden md:inline">{labels.signIn}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden h-10 w-10 rounded-xl border bg-surface-2 border-border text-text-1 flex items-center justify-center shrink-0 transition-colors"
            aria-label={mobileMenuOpen ? labels.menuClose : labels.menuOpen}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface/95 backdrop-blur-xl border-b border-border px-4 py-4 shadow-glass text-text-1">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-semibold text-text-1 rounded-xl bg-surface-2 hover:bg-primary/10 hover:text-primary transition-colors flex items-center justify-between"
              >
                <span>{link.label}</span>
              </Link>
            ))}
            <Link
              href={isLoggedIn ? dashboardRoute : "/admin-portal-login"}
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base font-semibold text-text-1 rounded-xl bg-surface-2 border border-border flex items-center gap-2"
            >
              {isLoggedIn ? <LayoutDashboard className="w-4 h-4 text-primary" /> : <User className="w-4 h-4 text-primary" />}
              <span>{isLoggedIn ? labels.dashboard : labels.signIn}</span>
            </Link>
            <Link
              href="/booking"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 text-base font-semibold text-white rounded-xl bg-primary text-center mt-1 shadow-sm"
            >
              {labels.bookLesson}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
