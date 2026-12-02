import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

/** Case study template. Sections are built one at a time (BRIEF §10). */
export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = caseStudies.find((p) => p.slug === slug);
  if (!project) notFound();

  return <article aria-label={`${project.name} case study`} />;
}
