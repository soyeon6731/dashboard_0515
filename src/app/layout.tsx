import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LTV Monitor — AX Analytics Platform",
  description: "저LTV 세그먼트 탐지 & 운영 모니터링 시스템",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
