"use client";

import { motion } from "framer-motion";
import { Folder } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8 }}
      className="group glass flex flex-col overflow-hidden rounded-2xl"
    >
      <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-accent/10 to-[var(--gradient-to)]/10">
        <Folder className="h-14 w-14 text-accent/40 transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 animate-shimmer opacity-0 transition-opacity group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1 text-xs font-medium uppercase tracking-wider text-accent">
          {project.domain}
        </div>
        <h3 className="text-xl font-semibold">{project.title}</h3>

        <p className="mb-4 mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mb-4 space-y-2">
          {project.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 text-sm text-muted-foreground"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Projects"
          title="Project Summary"
          description="Key projects demonstrating frontend expertise across insurance, healthcare, enterprise, and travel domains."
        />

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
