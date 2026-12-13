"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Box, Container, Stack } from "@mui/material";
import { SectionHeading } from "@/components/SectionHeading";
import type { ResearchArea } from "@/lib/content";
import { ResearchSvg } from "@/components/ResearchSvg";
import { getResearchTopics } from "@/lib/research";

export function ResearchSection({ initialResearch }: { initialResearch: ResearchArea[] }) {
  const topics = getResearchTopics(initialResearch);

  return (
    <Box component="section" className="sec" id="research">
      <Container
        maxWidth={false}
        sx={{
          maxWidth: "1240px",
          px: { xs: "20px", sm: "32px", md: "48px" },
        }}
      >
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            flexWrap: "wrap",
          }}
        >
          <SectionHeading className="big2 faculty-editorial-heading research-title">
            Research Areas
          </SectionHeading>
          <Link className="more" href="/research">
            Explore all research
            <svg viewBox="0 0 16 10" aria-hidden="true">
              <path d="M1 5h13M10 1l4.5 4L10 9" />
            </svg>
          </Link>
        </Stack>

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
