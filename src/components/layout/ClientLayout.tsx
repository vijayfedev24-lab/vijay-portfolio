"use client";

import { type ReactNode } from "react";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageLoader } from "@/components/layout/PageLoader";

export function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <div className="noise-overlay" aria-hidden />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
