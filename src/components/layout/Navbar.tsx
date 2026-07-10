"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          isScrolled ? "py-3" : "py-5",
        )}
      >
        <nav
          className={cn(
            "container-custom mx-auto flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 md:px-6",
            isScrolled && "glass shadow-lg",
          )}
        >
          <Link
            href="#home"
            className="text-lg font-semibold tracking-tight transition-opacity hover:opacity-70"
            onClick={() => setIsMobileOpen(false)}
          >
            {siteConfig.name.split(" ")[0]}
            <span className="text-accent">.</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              aria-label={isMobileOpen ? "Close menu" : "Open menu"}
              className="rounded-full p-2 transition-colors hover:bg-foreground/5 md:hidden"
              onClick={() => setIsMobileOpen((prev) => !prev)}
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      <motion.div
        initial={false}
        animate={{
          opacity: isMobileOpen ? 1 : 0,
          pointerEvents: isMobileOpen ? "auto" : "none",
        }}
        className="fixed inset-0 z-30 bg-background/80 backdrop-blur-xl md:hidden"
        onClick={() => setIsMobileOpen(false)}
      />

      <motion.div
        initial={false}
        animate={{ x: isMobileOpen ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed inset-y-0 right-0 z-[35] w-full max-w-xs glass p-6 pt-24 md:hidden"
      >
        <ul className="flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={{ opacity: 0, x: 20 }}
              animate={{
                opacity: isMobileOpen ? 1 : 0,
                x: isMobileOpen ? 0 : 20,
              }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={link.href}
                className="block rounded-xl px-4 py-3 text-lg font-medium transition-colors hover:bg-foreground/5"
                onClick={() => setIsMobileOpen(false)}
              >
                {link.label}
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}
