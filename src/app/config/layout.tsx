import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio Config",
  robots: { index: false, follow: false, noarchive: true, nocache: true },
};

export default function ConfigLayout({ children }: { children: React.ReactNode }) { return children; }
