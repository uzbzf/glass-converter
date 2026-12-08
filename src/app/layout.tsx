import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EFEFF4" },
    { media: "(prefers-color-scheme: dark)", color: "#060607" },
  ],
};

export const metadata: Metadata = {
  title: "Валюты",
  description:
    "Нативный PWA-конвертер валют в стиле iOS Liquid Glass с актуальными курсами USD, UZS, EUR, RUB и мировых валют.",
  applicationName: "Валюты",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Валюты",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "mobile-web-app-capable": "yes",
  },
};

const THEME_INIT_SCRIPT = `
try {
  var savedScheme = localStorage.getItem("color-scheme");
  var resolved = savedScheme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = resolved;
  var metaScheme = document.querySelector('meta[name="color-scheme"]');
  if (metaScheme) metaScheme.setAttribute("content", resolved);
} catch (e) {}
`;

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ru" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: THEME_INIT_SCRIPT,
          }}
        />
      </head>
      <body className="min-h-dvh flex flex-col relative">
        {children}
      </body>
    </html>
  );
}
