import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "N8N 자동화 실행",
  description: "N8N 워크플로우 실행 페이지",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}

