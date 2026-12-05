import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Сақ — алаяқтықтан қорғайтын ЖИ көмекші",
  description:
    "Күдікті SMS, хабарлама немесе сілтемені тексеріп, оның қаншалық қауіпті екенін қазақша түсіндіретін ЖИ көмекші. Қызылорда тұрғындарына арналған.",
  robots: "index, follow",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1f6763",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="kk">
      <head>
        {/* Golos Text — қазақ әріптерін толық қолдайды (Cyrillic Extended) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
