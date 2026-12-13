"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Box, Container } from "@mui/material";
import { SectionHeader } from "@/components/SectionHeading";
import type { ResearchArea } from "@/lib/content";
import { ResearchSvg } from "@/components/ResearchSvg";
import { getResearchTopics } from "@/lib/research";

export function ResearchSection({ initialResearch }: { initialResearch: ResearchArea[] }) {
  const topics = getResearchTopics(initialResearch);

  return (
    <Box component="section" className="sec" id="research">
      <Container maxWidth={false} disableGutters className="site-container">
        <SectionHeader
          title="Research Areas"
          href="/research"
          linkLabel="Explore all research"
        />

        <div className="rgrid">
          {topics.map((topic, idx) => (
            <Link
              key={topic.slug}
              className="rc"
              href={`/research#${topic.slug}`}
              style={{ "--c": String(idx % 5) } as CSSProperties}
            >
              <div className="rc-fig">
                {topic.imageUrl ? (
                  <img
                    className="art"
                    src={topic.imageUrl}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <ResearchSvg slug={topic.svgSlug} />
                )}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.summary}</p>
            </Link>
          ))}
        </div>
      </Container>
    </Box>
  );
}
