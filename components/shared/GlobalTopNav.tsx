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
    rtoPractice: "Free RTO Practice",
    gallery: "School & Cars",
    bookLesson: "Book Lesson",
    signIn: "Student Login",
    dashboard: "My Portal",
    menuOpen: "Open menu",
    menuClose: "Close menu",
  },
  HI: {
    courses: "कोर्स",
    rtoPractice: "मुफ्त RTO टेस्ट",
    gallery: "स्कूल और कारें",
    bookLesson: "क्लास बुक करें",
    signIn: "लॉग इन",
    dashboard: "मेरा पोर्टल",
    menuOpen: "मेनू खोलें",
    menuClose: "मेनू बंद करें",
  },
  TE: {
    courses: "కోర్సులు",
    rtoPractice: "ఉచిత RTO టెస్ట్",
    gallery: "స్కూల్ & కార్లు",
    bookLesson: "క్లాస్ బుక్ చేయండి",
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
      setScrolled(window.scrollY > 12);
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
    { label: labels.gallery, href: "/#gallery" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? "bg-surface/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-surface/90 backdrop-blur-md border-b border-border/70"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-3 sm:px-6 h-16 gap-2">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 min-w-0 flex-1 md:flex-initial">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center overflow-hidden bg-surface-2 border border-border shrink-0">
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
                <Car className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-display font-bold text-sm sm:text-base leading-tight text-text-1 truncate">
              {academyName}
            </span>
            <span className="text-[11px] font-medium text-text-3 leading-none hidden sm:block">
              Nandyal • RTO Certified
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {publicLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-sm font-semibold transition-colors"
          >
            <Calendar className="w-4 h-4" />
            <span>{labels.bookLesson}</span>
          </Link>

          {isLoggedIn ? (
            <Link
              href={dashboardRoute}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-2 hover:bg-border/50 border border-border text-text-1 text-sm font-semibold transition-colors"
              aria-label={labels.dashboard}
            >
              <LayoutDashboard className="w-4 h-4 text-primary" />
              <span className="hidden lg:inline">{labels.dashboard}</span>
            </Link>
          ) : (
            <Link
              href="/admin-portal-login"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-2 hover:bg-border/50 border border-border text-text-1 text-sm font-semibold transition-colors"
              aria-label={labels.signIn}
            >
              <User className="w-4 h-4 text-primary" />
              <span>{labels.signIn}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden h-10 w-10 rounded-xl bg-surface-2 border border-border text-text-1 flex items-center justify-center shrink-0"
            aria-label={mobileMenuOpen ? labels.menuClose : labels.menuOpen}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-surface border-b border-border px-4 py-4 shadow-lg">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {publicLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-semibold text-text-1 rounded-xl bg-surface-2 hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {link.label}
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
              className="px-4 py-3 text-base font-semibold text-white rounded-xl bg-primary text-center mt-1"
            >
              {labels.bookLesson}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
