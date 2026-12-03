import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cuber · 3×3 Cube Timer",
  description: "A focused speedcubing timer with random-state scrambles and solve review.",
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/cuber.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#efefed",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script>{`
          try {
            const { theme, accent } = JSON.parse(localStorage.getItem("turnform.preferences.v1")) ?? {};
            if (typeof accent === "string") document.documentElement.dataset.accent = accent;
            if (theme === "dark" || theme === "ink") {
              document.documentElement.dataset.theme = "dark";
              document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#111111");
            }
          } catch {}
        `}</script>
      </head>
      <body>{children}</body>
    </html>
  );
}
