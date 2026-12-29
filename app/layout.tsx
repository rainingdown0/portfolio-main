import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Projects from "@/app/ui/projects";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  display: "swap",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "KDE Main Portfolio",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.className} h-full scrollbar-thin antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <div className="flex min-h-svh">
          {children}
          <Projects />
        </div>
      </body>
    </html>
  );
}
