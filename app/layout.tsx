import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-context";
import { LangProvider } from "@/lib/lang-context";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "김현욱 포트폴리오 | GTM Engineer",
  // Matches the page: no years-of-experience claim, and the wording is the
  // Notion intro's own.
  description:
    "고객과 현업의 문제를 데이터로 정의하고, 해결책을 실제 업무에 정착시키는 GTM Engineer 김현욱의 포트폴리오입니다. 마이다스인 · 자비스앤빌런즈(삼쩜삼) · 플렉스.",
  keywords: ["포트폴리오", "GTM Engineer", "온톨로지", "AI 에이전트", "고객 경험"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The theme class is set before first paint so a light-mode reader never sees the dark hero flash.
    <html lang="ko" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
