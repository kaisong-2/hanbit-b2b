import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "한빛+ 기업교육 | 30년 IT 출판 노하우 기반 교육 솔루션",
  description:
    "한빛미디어의 30년 IT 출판 노하우를 바탕으로 기업 맞춤형 교육을 제공합니다. AI, 데이터, 클라우드 등 실무 중심 커리큘럼으로 임직원 역량을 강화하세요.",
  keywords: "기업교육, IT교육, 한빛미디어, AI교육, 데이터분석, 임직원교육",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="antialiased text-text-primary">{children}</body>
    </html>
  );
}
