"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education, languages } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Education"
          title="Academic Background"
          description="Educational qualifications and language proficiency."
        />

        <div className="mx-auto grid max-w-4xl gap-6">
          {education.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ x: 8 }}
              className="glass group flex items-center gap-6 rounded-2xl p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-accent-muted">
                <GraduationCap className="h-7 w-7 text-accent" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold">{item.degree}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.institution}
                  {item.location && ` · ${item.location}`}
                  {item.year && ` · ${item.year}`}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <h3 className="mb-4 text-center text-lg font-semibold">Languages</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {languages.map((lang) => (
              <span
                key={lang.name}
                className="glass rounded-full px-5 py-2.5 text-sm font-medium"
              >
                {lang.name}
                <span className="ml-2 text-muted-foreground">· {lang.level}</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
