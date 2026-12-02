import Hero from "@/components/Hero/Hero";
import WorkSection from "@/components/WorkSection/WorkSection";
import { sectionIds } from "@/content/site";

/**
 * Home. Sections are built one at a time (BRIEF §10):
 * Hero → Work (#work) → About (#about). The footer is in the layout.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <section id={sectionIds.about} className="scroll-target" aria-label="About" />
    </>
  );
}
