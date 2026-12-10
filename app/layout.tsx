import type { Metadata } from "next";
import { Geist, Geist_Mono, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const description =
  "서울과학기술대학교 HAI Lab 석사과정, AI 에이전트 엔지니어. 현대자동차그룹, 아이센스, SNC Lab, 온클레브와 함께 실제 업무 AX를 위한 LLM 기반 에이전트(도구, 스킬, 메모리)를 설계하고 개발합니다.";

export const metadata: Metadata = {
  metadataBase: new URL("https://winun1127.github.io"),
  title: "차승언 | AI 에이전트 엔지니어",
  description,
  openGraph: {
    title: "차승언 | AI 에이전트 엔지니어",
    description,
    images: ["/profile.png"],
    type: "profile",
    locale: "ko_KR",
  },
  twitter: {
    card: "summary",
    title: "차승언 | AI 에이전트 엔지니어",
    description,
    images: ["/profile.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} ${sourceSerif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset>
              <SiteHeader />
              <div className="flex flex-1 flex-col">{children}</div>
            </SidebarInset>
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  );
}
