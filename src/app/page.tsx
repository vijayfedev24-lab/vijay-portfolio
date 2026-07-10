import { ClientLayout } from "@/components/layout/ClientLayout";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <ClientLayout>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Education />
      <TechStack />
      <Contact />
    </ClientLayout>
  );
}
