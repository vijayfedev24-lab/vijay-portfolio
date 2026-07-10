"use client";

import { motion } from "framer-motion";
import { aboutContent } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/ui/MotionWrapper";

export function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="About Me"
          title={aboutContent.headline}
          description="A passionate developer dedicated to excellence in every line of code."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-3">
            <StaggerContainer className="space-y-6">
              {aboutContent.paragraphs.map((paragraph, i) => (
                <StaggerItem key={i}>
                  <p className="text-lg leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          <div className="lg:col-span-2">
            <div className="grid grid-cols-2 gap-4">
              {aboutContent.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ y: -4 }}
                  className="glass rounded-2xl p-6 text-center"
                >
                  <p className="text-3xl font-bold gradient-text md:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
