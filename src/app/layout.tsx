import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "포켓몬 탐험대 - 오늘, 어떤 포켓몬을 만나 볼래?",
  description: "서로 다른 모습과 특별한 능력을 가진 포켓몬을 만나 보세요. 새로운 포켓몬과 함께 신나는 모험을 시작해요!",
  keywords: ["포켓몬", "포켓몬 탐험대", "피카츄", "포켓몬 도감", "포켓몬 모험"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
