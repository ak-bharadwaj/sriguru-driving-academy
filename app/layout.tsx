import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "@uploadthing/react/styles.css";
import "./globals.css";
import { NextSSRPlugin } from "@uploadthing/react/next-ssr-plugin";
import { extractRouterConfig } from "uploadthing/server";
import { ourFileRouter } from "@/app/api/uploadthing/core";

import { GlobalTopNav } from "@/components/shared/GlobalTopNav";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { AIChatbot } from "@/components/shared/AIChatbot";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { NavProgressBar } from "@/components/shared/NavProgressBar";
import { Suspense } from "react";

// Load custom fonts from next/font/google matching premium styling specs
const displayFont = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-display",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Sri Guru Driving School | RTO Learning License Test & Driving Academy Nandyal",
  description: "Sri Guru Driving School in Nandyal offers government-certified driving training. Practice RTO exam mock tests, road signs flashcards, and learn parallel parking online.",
  keywords: [
    "RTO learning license test",
    "RTO exam preparation online",
    "free RTO mock test AP",
    "Sri Guru Driving School Nandyal",
    "driving school near me Nandyal",
    "road signs flashcards",
    "learning license practice test",
    "driving academy Nandyal",
    "clutch control and parallel parking training"
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('sgda_theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (saved === 'dark' || (!saved && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${displayFont.variable} ${bodyFont.variable} ${jetbrainsMono.variable} antialiased bg-void text-text-1 min-h-screen w-full selection:bg-primary/20 selection:text-primary relative overflow-x-hidden transition-colors duration-200`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary focus:text-white focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <NextSSRPlugin routerConfig={extractRouterConfig(ourFileRouter)} />
        <MotionProvider>
          <AuthProvider>
            {/* Top nav progress bar — fires on every route change */}
            <Suspense fallback={null}>
              <NavProgressBar />
            </Suspense>
            <GlobalTopNav />
            <AIChatbot />

            <main id="main-content" className="relative z-10 flex flex-col min-h-screen w-full bg-void">
              {children}
            </main>
          </AuthProvider>
        </MotionProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Suppress harmless @react-three/fiber deprecation warning for THREE.Clock
              const originalWarn = console.warn;
              console.warn = function(...args) {
                if (args[0] && typeof args[0] === 'string' && args[0].includes('THREE.Clock: This module has been deprecated')) return;
                originalWarn.apply(console, args);
              };
            `,
          }}
        />
        {process.env.NODE_ENV === "development" && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(registrations) {
                    for(let registration of registrations) {
                      registration.unregister();
                    }
                  });
                }
              `,
            }}
          />
        )}
      </body>
    </html>
  );
}
