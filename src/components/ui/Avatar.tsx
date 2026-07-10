"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";
import { cn } from "@/lib/utils";

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizes = {
  sm: "h-12 w-12",
  md: "h-20 w-20",
  lg: "h-32 w-32",
  xl: "h-40 w-40 md:h-48 md:w-48",
};

export function Avatar({
  src,
  alt = "Profile photo",
  size = "lg",
  className,
}: AvatarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden rounded-full ring-4 ring-accent/20 ring-offset-4 ring-offset-background",
        sizes[size],
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/20 via-accent/10 to-transparent">
          <div className="flex h-[70%] w-[70%] items-center justify-center rounded-full bg-gradient-to-br from-accent to-[var(--gradient-to)]">
            <User className="h-1/2 w-1/2 text-white" strokeWidth={1.5} />
          </div>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-black/10 to-transparent" />
    </motion.div>
  );
}
