import type { CSSProperties } from "react";
import AutoplayVideo from "@/components/AutoplayVideo/AutoplayVideo";
import Comparison from "@/components/Comparison/Comparison";
import Mockup from "@/components/Mockup/Mockup";
import NarrativeRow from "@/components/NarrativeRow/NarrativeRow";
import ResponsiveImage from "@/components/ResponsiveImage";
import type { CaseStudyItem, CaseStudyProject } from "@/content/projects";
import styles from "./CaseStudyItems.module.css";

/** Id of the heading of item `index` in a group whose ids start with `idPrefix` */
export const itemHeadingId = (idPrefix: string, index: number) => `${idPrefix}-${index}`;

/** Id of the first narrative heading among `items` (names the section) */
export function firstHeadingId(items: CaseStudyItem[], idPrefix: string) {
  const i = items.findIndex((item) => item.type === "narrative");
  return i < 0 ? undefined : itemHeadingId(idPrefix, i);
}

/**
 * A column of case study items — narrative rows, images, Before / After
 * comparisons, videos — 56 / 80 / 120 apart (case-study/group-gap), centred.
 * Used for each Solution group and for the single-group sections
 * (Cross-Team Collaboration, Design Handoff, Outcome).
 * Motion: each item rises in as one unit as it scrolls into view; a text row
 * does so on desktop only — below 1440 its heading and paragraphs enter one by
 * one (NarrativeRow). Videos play while in view (AutoplayVideo).
 */
export default function CaseStudyItems({
  items,
  idPrefix,
  project,
}: {
  items: CaseStudyItem[];
  idPrefix: string;
  project: CaseStudyProject;
}) {
  const renderItem = (item: CaseStudyItem, i: number) => {
    switch (item.type) {
      case "narrative":
        return (
          <div key={i} className={styles.full} data-reveal="desktop">
            <NarrativeRow narrative={item.narrative} headingId={itemHeadingId(idPrefix, i)} />
          </div>
        );
      case "comparison": {
        const comparison = project.caseStudy.comparisons.find((c) => c.id === item.id);
        if (!comparison) throw new Error(`Case study: no comparison "${item.id}" in caseStudy.comparisons`);
        return (
          <div key={i} className={styles.wide} data-reveal="">
            <Comparison comparison={comparison} />
          </div>
        );
      }
      case "image":
        return (
          <div key={i} className={item.width === "full" ? styles.full : styles.wide} data-reveal="">
            <ResponsiveImage name={item.image} alt={item.imageAlt} className={styles.image} />
          </div>
        );
      case "video": {
        const video = (
          <AutoplayVideo
            src={`/videos/${item.src}`}
            sizes={{
              tablet: item.tabletSrc && `/videos/${item.tabletSrc}`,
              mobile: item.mobileSrc && `/videos/${item.mobileSrc}`,
            }}
            poster={`/videos/${item.poster}`}
            label={item.label}
            className={item.frame === "mockup" ? undefined : styles.roundedVideo}
          />
        );
        return item.frame === "mockup" ? (
          <div key={i} className={styles.wide} data-reveal="">
            <Mockup>{video}</Mockup>
          </div>
        ) : (
          <div
            key={i}
            className={styles.custom}
            data-reveal=""
            style={{ "--desktop-width": `${item.desktopWidth}px` } as CSSProperties}
          >
            {video}
          </div>
        );
      }
    }
  };

  return <div className={styles.group}>{items.map(renderItem)}</div>;
}
