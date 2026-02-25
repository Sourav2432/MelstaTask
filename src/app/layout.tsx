import type { Metadata } from "next";
import { AppProviders } from "@/contexts/app-providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Melsta Task",
  description: "Frontend assessment project with Next.js"
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
