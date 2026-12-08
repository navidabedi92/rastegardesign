import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyChallenge from "@/components/CaseStudy/CaseStudyChallenge";
import CaseStudyDetails from "@/components/CaseStudy/CaseStudyDetails";
import CaseStudyHero from "@/components/CaseStudy/CaseStudyHero";
import CaseStudySolution from "@/components/CaseStudy/CaseStudySolution";
import CaseStudyStory from "@/components/CaseStudy/CaseStudyStory";
import BackToTop from "@/components/BackToTop/BackToTop";
import { caseStudies } from "@/content/projects";
import { site } from "@/content/site";

// Static export: one page per project that has a case study.
export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  return { title: project ? `${project.name} case study — ${site.name}` : site.title };
}

/**
 * Case study template. Sections are built one at a time (BRIEF §10).
 * Motion (MOTION.md › Case study): the navbar enters as on Home; the hero follows
 * 0.5s later and every other block rises in as it scrolls into view
 * ([data-reveal]). Videos play while in view (AutoplayVideo).
 */
export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article aria-label={`${project.name} case study`}>
      <CaseStudyHero project={project} />
      <CaseStudyDetails project={project} />
      <CaseStudyChallenge project={project} />
      <CaseStudySolution project={project} />
      <CaseStudyStory project={project} items={project.caseStudy.crossTeam} id="cross-team" />
      <CaseStudyStory project={project} items={project.caseStudy.handoff} id="handoff" />
      <CaseStudyStory project={project} items={project.caseStudy.outcome} id="outcome" />
      {/* A long page: a way back up (appears after 2 screens, stops above the footer) */}
      <BackToTop />
    </article>
  );
}
