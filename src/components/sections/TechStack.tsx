"use client";

import { motion } from "framer-motion";
import { techStack } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TechStack() {
  return (
    <section id="tech-stack" className="section-padding bg-card/30">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools I Work With"
          description="A comprehensive toolkit for building modern applications."
        />

        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((tech, index) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.04,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              whileHover={{
                scale: 1.08,
                y: -4,
                transition: { type: "spring", stiffness: 400 },
              }}
              className="glass cursor-default rounded-full px-5 py-2.5 text-sm font-medium transition-shadow hover:shadow-md"
            >
              {tech}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
