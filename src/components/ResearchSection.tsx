"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { Box, Container } from "@mui/material";
import { SectionHeader } from "@/components/SectionHeading";
import { ResearchSvg } from "@/components/ResearchSvg";
import { researchTopics } from "@/lib/research";

export function ResearchSection() {
  return (
    <Box component="section" className="sec" id="research">
      <Container maxWidth={false} disableGutters className="site-container">
        <SectionHeader
          title="Research Areas"
          href="/research"
          linkLabel="Explore all research"
        />

        <div className="rgrid">
          {researchTopics.map((topic, idx) => (
            <Link
              key={topic.slug}
              className="rc"
              href={`/research#${topic.slug}`}
              style={{ "--c": String(idx % 5) } as CSSProperties}
            >
              <div className="rc-fig">
                <ResearchSvg slug={topic.slug} />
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
